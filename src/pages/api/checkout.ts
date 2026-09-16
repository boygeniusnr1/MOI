import Stripe from 'stripe';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const stripeSecretKey = import.meta.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;
const SHIPPING_RATE_CENTS = 1150;
const FREE_SHIPPING_THRESHOLD_CENTS = 5000;

interface CartRequestItem {
	id?: unknown;
	quantity?: unknown;
}

export const POST: APIRoute = async ({ request }) => {
	if (!stripe) {
		return Response.json({ error: 'Stripe is not configured on the server.' }, { status: 503 });
	}

	try {
		const body = (await request.json()) as { items?: unknown };
		if (!Array.isArray(body.items) || body.items.length === 0) {
			return Response.json({ error: 'Your cart is empty.' }, { status: 400 });
		}

		const allProducts = await getCollection('products');
		const origin = new URL(request.url).origin;
		const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
		let shippableSubtotalCents = 0;

		for (const rawItem of body.items as CartRequestItem[]) {
			const id = typeof rawItem.id === 'string' ? rawItem.id : '';
			const quantity = Number(rawItem.quantity);
			const product = allProducts.find((entry) => entry.data.id === id);

			if (!product || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99) {
				return Response.json({ error: 'Your cart contains an invalid item.' }, { status: 400 });
			}

			const unitAmount = Math.round(product.data.price * 100);
			const productImages = product.data.images?.length
				? [new URL(product.data.images[0], origin).toString()]
				: undefined;

			lineItems.push({
				price_data: {
					currency: 'nzd',
					product_data: {
						name: product.data.name,
						images: productImages,
					},
					unit_amount: unitAmount,
				},
				quantity,
			});

			if (!product.data.shippingExempt) {
				shippableSubtotalCents += unitAmount * quantity;
			}
		}

		const shippingOptions: Stripe.Checkout.SessionCreateParams.ShippingOption[] =
			shippableSubtotalCents > 0 && shippableSubtotalCents < FREE_SHIPPING_THRESHOLD_CENTS
				? [{
					shipping_rate_data: {
						type: 'fixed_amount',
						fixed_amount: { amount: SHIPPING_RATE_CENTS, currency: 'nzd' },
						display_name: 'NZ shipping',
						delivery_estimate: {
							minimum: { unit: 'business_day', value: 2 },
							maximum: { unit: 'business_day', value: 7 },
						},
					},
				}]
				: [];

		const site = import.meta.env.SITE || origin;
		const session = await stripe.checkout.sessions.create({
			ui_mode: 'embedded_page',
			line_items: lineItems,
			mode: 'payment',
			return_url: `${site}/shop?session_id={CHECKOUT_SESSION_ID}`,
			...(shippingOptions.length > 0 ? { shipping_options: shippingOptions } : {}),
			...(shippableSubtotalCents > 0
				? { shipping_address_collection: { allowed_countries: ['NZ'] as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[] } }
				: {}),
			metadata: {
				shippable_subtotal_cents: String(shippableSubtotalCents),
			},
		});

		if (!session.client_secret) {
			console.error('Stripe did not return an Embedded Checkout client secret.');
			return Response.json({ error: 'Unable to start checkout.' }, { status: 502 });
		}

		return Response.json({ clientSecret: session.client_secret });
	} catch (error) {
		if (error instanceof Stripe.errors.StripeError) {
			console.error('Stripe checkout session failed:', {
				type: error.type,
				code: error.code,
				message: error.message,
				param: error.param,
			});
			return Response.json({ error: error.message }, { status: 502 });
		}

		console.error('Stripe checkout session failed:', error);
		return Response.json({ error: 'Unable to start checkout. Please try again.' }, { status: 502 });
	}
};

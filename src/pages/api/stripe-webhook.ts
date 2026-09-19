import Stripe from 'stripe';
import { Resend } from 'resend';
import type { APIRoute } from 'astro';

const stripeSecretKey = import.meta.env.STRIPE_SECRET_KEY;
const webhookSecret = import.meta.env.STRIPE_WEBHOOK_SECRET;
const resendApiKey = import.meta.env.RESEND_API_KEY;
const notificationRecipients = (import.meta.env.ORDER_NOTIFICATION_EMAILS || '')
	.split(',')
	.map((email: string) => email.trim())
	.filter(Boolean);
const orderFromEmail = import.meta.env.ORDER_FROM_EMAIL;
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

const escapeHtml = (value: string) =>
	value.replace(/[&<>"']/g, (character) => ({
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&#039;',
	}[character] || character));

const formatMoney = (amount: number | null | undefined) =>
	`NZ$${((amount || 0) / 100).toFixed(2)}`;

async function notifyPackingTeam(session: Stripe.Checkout.Session, eventId: string) {
	if (!resend || !orderFromEmail || notificationRecipients.length === 0) {
		throw new Error('Resend order notifications are not configured.');
	}

	const lineItems = await stripe!.checkout.sessions.listLineItems(session.id, {
		limit: 100,
	});
	const customer = session.customer_details;
	const address = customer?.address;
	const customerName = customer?.name || 'Not provided';
	const customerEmail = customer?.email || 'Not provided';
	const addressLines = [
		address?.line1,
		address?.line2,
		[address?.city, address?.state, address?.postal_code].filter(Boolean).join(', '),
		address?.country,
	].filter(Boolean);
	const itemRows = lineItems.data.map((item) => `
		<tr>
			<td style="padding:8px 12px;border-bottom:1px solid #ddd">${escapeHtml(item.description || 'Item')}</td>
			<td style="padding:8px 12px;border-bottom:1px solid #ddd;text-align:center">${item.quantity || 0}</td>
			<td style="padding:8px 12px;border-bottom:1px solid #ddd;text-align:right">${formatMoney(item.amount_total)}</td>
		</tr>
	`).join('');
	const textItems = lineItems.data
		.map((item) => `${item.quantity || 0} x ${item.description || 'Item'} - ${formatMoney(item.amount_total)}`)
		.join('\n');
	const addressText = addressLines.length > 0 ? addressLines.join('\n') : 'No shipping address provided';
	const addressHtml = addressLines.length > 0
		? addressLines.map((line) => escapeHtml(line as string)).join('<br>')
		: 'No shipping address provided';

	const { error } = await resend.emails.send({
		from: orderFromEmail,
		to: notificationRecipients,
		subject: `New paid order - ${session.id}`,
		text: [
			'A new paid order is ready to pack.',
			`Customer: ${customerName}`,
			`Email: ${customerEmail}`,
			`Shipping address:\n${addressText}`,
			`Items:\n${textItems}`,
			`Subtotal: ${formatMoney(session.amount_subtotal)}`,
			`Shipping: ${formatMoney(session.total_details?.amount_shipping)}`,
			`Total: ${formatMoney(session.amount_total)}`,
			`Stripe session: ${session.id}`,
			`Webhook event: ${eventId}`,
		].join('\n\n'),
		html: `
			<h1>New paid order ready to pack</h1>
			<h2>Customer</h2>
			<p>${escapeHtml(customerName)}<br>${escapeHtml(customerEmail)}</p>
			<h2>Shipping address</h2>
			<p>${addressHtml}</p>
			<h2>Items</h2>
			<table style="border-collapse:collapse;width:100%;max-width:640px">
				<thead><tr><th style="padding:8px 12px;text-align:left">Item</th><th style="padding:8px 12px">Qty</th><th style="padding:8px 12px;text-align:right">Amount</th></tr></thead>
				<tbody>${itemRows}</tbody>
			</table>
			<p>
				Subtotal: ${formatMoney(session.amount_subtotal)}<br>
				Shipping: ${formatMoney(session.total_details?.amount_shipping)}<br>
				<strong>Total: ${formatMoney(session.amount_total)}</strong>
			</p>
			<p>Stripe session: ${escapeHtml(session.id)}</p>
		`,
	});

	if (error) throw new Error(`Resend failed: ${error.message}`);
}

export const POST: APIRoute = async ({ request }) => {
	if (!stripe || !webhookSecret) {
		console.error('Stripe webhook is not configured.');
		return new Response('Webhook is not configured.', { status: 503 });
	}

	const signature = request.headers.get('stripe-signature');
	if (!signature) return new Response('Missing Stripe signature.', { status: 400 });

	const payload = await request.text();
	let event: Stripe.Event;
	try {
		event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
	} catch (error) {
		console.error('Stripe webhook signature verification failed:', error);
		return new Response('Invalid webhook signature.', { status: 400 });
	}

	try {
		switch (event.type) {
			case 'checkout.session.completed':
			case 'checkout.session.async_payment_succeeded': {
				const session = event.data.object as Stripe.Checkout.Session;
				if (session.payment_status !== 'paid') {
					console.info('Stripe checkout completed without a paid status:', session.id);
					break;
				}
				await notifyPackingTeam(session, event.id);
				console.info('Packing notification sent for Stripe checkout:', session.id);
				break;
			}
			default:
				break;
		}

		return Response.json({ received: true });
	} catch (error) {
		console.error('Stripe webhook processing failed:', error);
		return new Response('Webhook processing failed.', { status: 500 });
	}
};

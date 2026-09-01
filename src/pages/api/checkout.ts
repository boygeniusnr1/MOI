import Stripe from 'stripe';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const STRIPE_SECRET_KEY = import.meta.env.STRIPE_SECRET_KEY;

// Only initialize Stripe if the key exists to prevent build-time crashes
const stripe = STRIPE_SECRET_KEY ? new Stripe(STRIPE_SECRET_KEY) : null;

export const POST: APIRoute = async ({ request }) => {
  if (!stripe) {
    return new Response(JSON.stringify({ error: 'Stripe is not configured on the server.' }), { status: 500 });
  }

  try {
    const body = await request.json();
    const items = body.items as { id: string, quantity: number }[];

    if (!items || items.length === 0) {
      return new Response(JSON.stringify({ error: 'No items in cart' }), { status: 400 });
    }

    // Fetch products from content collection
    const allProducts = await getCollection('products');
    const origin = new URL(request.url).origin;
    
    const line_items = items.map(item => {
      const product = allProducts.find(p => p.data.id === item.id);
      if (!product) {
        throw new Error(`Product ${item.id} not found`);
      }
      
      const productImages = product.data.images && product.data.images.length > 0
        ? [new URL(product.data.images[0], origin).toString()]
        : undefined;

      return {
        price_data: {
          currency: 'nzd',
          product_data: {
            name: product.data.name,
            images: productImages,
          },
          unit_amount: Math.round(product.data.price * 100), // convert to cents
        },
        quantity: item.quantity,
      };
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: `${import.meta.env.SITE || 'http://localhost:4321'}/shop?success=true`,
      cancel_url: `${import.meta.env.SITE || 'http://localhost:4321'}/shop?canceled=true`,
    });

    if (!session.url) {
      return new Response(JSON.stringify({ error: 'Error creating checkout session' }), { status: 500 });
    }

    return new Response(JSON.stringify({ url: session.url }), { status: 200 });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};

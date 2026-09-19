import Stripe from 'stripe';
import type { APIRoute } from 'astro';

const stripeSecretKey = import.meta.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;

export const GET: APIRoute = async ({ url }) => {
	if (!stripe) return Response.json({ error: 'Stripe is not configured on the server.' }, { status: 503 });

	const sessionId = url.searchParams.get('session_id');
	if (!sessionId || !sessionId.startsWith('cs_')) {
		return Response.json({ error: 'Invalid checkout session.' }, { status: 400 });
	}

	try {
		const session = await stripe.checkout.sessions.retrieve(sessionId);
		return Response.json({
			status: session.payment_status,
			complete: session.status === 'complete' && session.payment_status === 'paid',
		});
	} catch (error) {
		console.error('Stripe checkout session lookup failed:', error);
		return Response.json({ error: 'Unable to verify checkout status.' }, { status: 502 });
	}
};

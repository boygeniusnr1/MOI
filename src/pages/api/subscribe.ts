import type { APIRoute } from 'astro';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SubscriptionRequest {
	email?: unknown;
	name?: unknown;
	newsletter?: unknown;
	events?: unknown;
}

const getString = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
const isChecked = (value: unknown) => value === true || value === 'true';

export const POST: APIRoute = async ({ request }) => {
	try {
		const body = (await request.json()) as SubscriptionRequest;
		const email = getString(body.email).toLowerCase();
		const name = getString(body.name);

		if (!EMAIL_PATTERN.test(email)) {
			return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 });
		}
		if (!isChecked(body.newsletter)) {
			return Response.json({ error: 'Please confirm that you want to receive the newsletter.' }, { status: 400 });
		}

		const apiKey = import.meta.env.MAILCHIMP_API_KEY;
		const audienceId = import.meta.env.MAILCHIMP_AUDIENCE_ID;
		const serverPrefix = (import.meta.env.MAILCHIMP_SERVER_PREFIX || apiKey?.split('-').pop() || '').trim().toLowerCase();

		if (!apiKey || !audienceId || !serverPrefix) {
			console.error('Mailchimp is not configured. Set MAILCHIMP_API_KEY, MAILCHIMP_AUDIENCE_ID, and MAILCHIMP_SERVER_PREFIX.');
			return Response.json({ error: 'The mailing list is temporarily unavailable. Please try again later.' }, { status: 503 });
		}
		if (!/^[a-z0-9]+$/.test(serverPrefix)) {
			console.error('Mailchimp server prefix is invalid:', serverPrefix);
			return Response.json({ error: 'The mailing list is temporarily unavailable. Please try again later.' }, { status: 503 });
		}

		const mergeFields: Record<string, string> = {};
		if (name) mergeFields.FNAME = name;

		const tags = [
			'Newsletter',
			isChecked(body.events) && 'Events',
		].filter((tag): tag is string => Boolean(tag));

		const mailchimpResponse = await fetch(
			`https://${serverPrefix}.api.mailchimp.com/3.0/lists/${encodeURIComponent(audienceId)}/members`,
			{
				method: 'POST',
				headers: {
					Authorization: `Basic ${btoa(`moi:${apiKey}`)}`,
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					email_address: email,
					status: 'pending',
					merge_fields: mergeFields,
					tags,
				}),
			},
		);

		const mailchimpBody = (await mailchimpResponse.json()) as {
			title?: string;
			detail?: string;
			errors?: Array<{ field?: string; message?: string }>;
		};

		if (!mailchimpResponse.ok) {
			if (mailchimpResponse.status === 400 && mailchimpBody.title === 'Member Exists') {
				return Response.json(
					{ error: 'This email is already subscribed or awaiting confirmation.' },
					{ status: 409 },
				);
			}

			console.error('Mailchimp subscription failed:', {
				status: mailchimpResponse.status,
				title: mailchimpBody.title,
				detail: mailchimpBody.detail,
				errors: mailchimpBody.errors,
				serverPrefix,
			});
			return Response.json({ error: 'We could not subscribe you right now. Please try again later.' }, { status: 502 });
		}

		return Response.json(
			{ message: 'Thanks! Please check your inbox to confirm your subscription.' },
			{ status: 201 },
		);
	} catch (error) {
		console.error('Subscription request failed:', error);
		return Response.json({ error: 'We could not process your subscription. Please try again later.' }, { status: 400 });
	}
};

// Contact form API endpoint
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

interface ContactFormData {
	name: string;
	email: string;
	message: string;
}

export const POST: RequestHandler = async ({ request, platform }) => {
	try {
		// Parse request body
		const data: ContactFormData = await request.json();
		const { name, email, message } = data;

		// Validate required fields
		if (!name || !email || !message) {
			return json({ error: 'All fields are required' }, { status: 400 });
		}

		// Validate email format
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			return json({ error: 'Invalid email address' }, { status: 400 });
		}

		// Check for Resend API key
		const resendApiKey = platform?.env?.RESEND_API_KEY;

		if (!resendApiKey) {
			// In development without Resend configured, log and return success
			console.log('Contact form submission (Resend not configured):');
			console.log({ name, email, message });
			return json({
				success: true,
				message: 'Message received (email not sent - Resend API key not configured)'
			});
		}

		// Send email via Resend API
		const response = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${resendApiKey}`
			},
			body: JSON.stringify({
				from: 'Fiction House <noreply@fictionhouse.com>',
				to: 'contact@fictionhouse.com',
				reply_to: email,
				subject: `Contact Form: ${name}`,
				text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
			})
		});

		if (!response.ok) {
			const errorData = await response.json();
			console.error('Resend API error:', errorData);
			return json({ error: 'Failed to send message' }, { status: 500 });
		}

		return json({ success: true });
	} catch (err) {
		console.error('Contact form error:', err);
		return json({ error: 'Failed to process request' }, { status: 500 });
	}
};

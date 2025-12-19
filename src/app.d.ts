// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces

declare global {
	namespace App {
		interface Error {
			message: string;
			code?: string;
		}
		interface Locals {
			user?: {
				id: string;
				email: string;
				name: string;
			};
		}
		interface PageData {}
		interface PageState {}
		interface Platform {
			env: {
				DB: D1Database;
				BUCKET: R2Bucket;
				GROVEAUTH_URL: string;
				GROVEAUTH_CLIENT_ID: string;
				GROVEAUTH_CLIENT_SECRET: string;
				RESEND_API_KEY: string;
				SITE_NAME: string;
				CONTACT_EMAIL: string;
			};
		}
	}
}

export {};

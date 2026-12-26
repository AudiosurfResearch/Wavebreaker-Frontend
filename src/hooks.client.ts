import { handleErrorWithSentry } from '@sentry/sveltekit';
import { SENTRY_DSN, SENTRY_SAMPLE_RATE } from '$app/env/public';
import * as Sentry from '@sentry/sveltekit';

Sentry.init({
  dsn: SENTRY_DSN,
	environment: process.env.NODE_ENV,
	tracesSampleRate: SENTRY_SAMPLE_RATE === undefined ? Number(SENTRY_SAMPLE_RATE) : undefined,
	// Turns off collection of data that could identify users. Adjust per category:
	// https://docs.sentry.io/platforms/javascript/configuration/options/#dataCollection
	dataCollection: {
		userInfo: false,
		graphQL: { document: false, variables: false },
		genAI: { inputs: false, outputs: false },
		databaseQueryData: false,
		queues: false,
		httpBodies: [],
		httpHeaders: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
		cookies: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
		urlQueryParams: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] }
	}
});

// If you have a custom error handler, pass it to `handleErrorWithSentry`
export const handleError = handleErrorWithSentry();

import * as Sentry from '@sentry/sveltekit';
import type { Handle, HandleServerError } from '@sveltejs/kit/hooks';
import { sequence } from '@sveltejs/kit/hooks';
import type { LyricEntry } from '#lib/errors.js';

export const handleError: HandleServerError = Sentry.handleErrorWithSentry(
	async ({ error, kind }) => {
		const textArray: LyricEntry[] = [
			{
				lyric: "Don't let me go!",
				url: 'https://soundcloud.com/asuzora/dont-ft-ranasol'
			},
			{
				lyric: 'And I falter as an afterthought',
				url: 'https://www.youtube.com/watch?v=0iVlSNpq8i8'
			},
			{
				lyric: "It's okay, I am paper, recycled easily",
				url: 'https://jamiepaige.bandcamp.com/album/c-sides'
			}
		];
		const randomLyric = textArray[Math.floor(Math.random() * textArray.length)]!;

		if (kind === 'unknown') {
			return { message: 'Internal error', randomLyric };
		} else {
			return { message: error.message, randomLyric };
		}
	}
);

// see https://github.com/openapi-ts/openapi-typescript/blob/main/packages/openapi-fetch/examples/sveltekit/src/hooks.server.ts
export const handle: Handle = sequence(Sentry.sentryHandle(), async ({ event, resolve }) => {
	return resolve(event, {
		filterSerializedResponseHeaders(name) {
			// SvelteKit doesn't serialize any headers on server-side fetches by default but openapi-fetch uses this header for empty responses.
			return name === 'content-length' || name === 'content-type';
		}
	});
});

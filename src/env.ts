import { defineEnvVars } from '@sveltejs/kit/env';
import * as z from "zod";

export const variables = defineEnvVars({
  BACKEND_BASE_URL: { public: true, description: "URL the Wavebreaker API is reachable at" },
  SENTRY_DSN: { public: true, description: "URL to send tracing and error tracking data to (see https://sentry.io)", schema: z.optional(z.string()) },
  SENTRY_SAMPLE_RATE: { public: true, description: "See https://docs.sentry.io/concepts/key-terms/sample-rates/", schema: z.optional(z.string()) }
});

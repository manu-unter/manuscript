import posthog from 'posthog-js';

// Leave missing tokens unset and leave the client uninitialized rather than passing an empty or placeholder key.
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

if (token) {
  posthog.init(token, {
    // In production this is '/ingest', proxied to PostHog EU by the rewrites in vercel.json.
    // Locally (next dev ignores vercel.json) it is the EU ingest host itself.
    api_host: host || 'https://eu.i.posthog.com',
    // The project lives in PostHog EU; links into the PostHog app must point there.
    ui_host: 'https://eu.posthog.com',
    // Include the defaults option as required by PostHog
    defaults: '2026-08-30',
    // Enables capturing unhandled exceptions via Error Tracking
    capture_exceptions: true,
    // Turn on debug in development mode
    debug: process.env.NODE_ENV === 'development',
    // Structured logs sent through posthog.logger only; console output is not captured.
    logs: {
      serviceName: 'manuscript-web',
      environment: process.env.NODE_ENV,
    },
  });

  posthog.logger.info('client initialised');
} else if (process.env.NODE_ENV === 'development') {
  console.error(
    'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured'
  );
}

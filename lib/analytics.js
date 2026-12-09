import posthog from 'posthog-js';

// PostHog project API key (public by design). Set NEXT_PUBLIC_POSTHOG_KEY at build time;
// without it, analytics stays off and the consent banner is hidden.
export const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;

let started = false;

export function initAnalytics() {
  if (started || !POSTHOG_KEY || typeof window === 'undefined') return false;
  posthog.init(POSTHOG_KEY, {
    api_host: 'https://eu.i.posthog.com', // EU cloud: data stays in the EU
    ui_host: 'https://eu.posthog.com',
    capture_pageview: 'history_change', // client-side navigation counts as pageviews
    // Nothing is stored and nothing is captured until the visitor decides.
    // Session replay only runs after "Accept".
    cookieless_mode: 'on_reject',
    person_profiles: 'identified_only',
    capture_exceptions: true, // error tracking (also enable it in project settings)
    session_recording: {
      maskAllInputs: true,
    },
  });
  started = true;
  return true;
}

export function consentStatus() {
  initAnalytics(); // child effects run before the app's, so make sure we're started
  return started ? posthog.get_explicit_consent_status() : 'off';
}

export function setConsent(accepted) {
  if (!started) return;
  if (accepted) posthog.opt_in_capturing();
  else posthog.opt_out_capturing();
}

export function track(event, properties) {
  if (started) posthog.capture(event, properties);
}

export function onFlag(key, callback) {
  initAnalytics();
  if (!started) return () => {};
  return posthog.onFeatureFlags(() => callback(posthog.getFeatureFlag(key)));
}

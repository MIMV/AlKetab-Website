// Visit counting for alketab.app with PostHog: page views and time on page, nothing else.

// A PostHog project token is public by design: it can only send events, never read them.
const POSTHOG_TOKEN = "phc_QqEF8nxeXbW3pCq63wZhXf5ToehUd597RKyQQv2aHJ1";
const POSTHOG_HOST = "https://us.i.posthog.com";

// "$pageleave" is what carries the time spent on the page.
const COUNTED_EVENTS = new Set(["$pageview", "$pageleave"]);

export const startAnalytics = () => {
  // Only the built site counts visits; `npm run dev` never does.
  if (!import.meta.env.PROD) return;

  // Loaded as its own file, after the page, so it never slows the first paint.
  void import("posthog-js").then(({ default: posthog }) => {
    posthog.init(POSTHOG_TOKEN, {
      api_host: POSTHOG_HOST,
      defaults: "2026-08-30",

      // No clicks.
      autocapture: false,
      rageclick: false,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      disable_scroll_properties: true,

      // No recording, and none of the other products.
      disable_session_recording: true,
      capture_performance: false,
      capture_exceptions: false,
      disable_surveys: true,
      disable_product_tours: true,
      disable_conversations: true,
      disable_web_experiments: true,
      advanced_disable_flags: true,
      disable_external_dependency_loading: true,

      // Last gate: whatever is switched on in the PostHog project later, only these two events leave the page.
      before_send: (event) => (event && COUNTED_EVENTS.has(event.event) ? event : null),
    });
  });
};

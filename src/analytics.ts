// Visit counting for alketab.app with PostHog: page views and time on page, nothing else.

// A PostHog project token is public by design: it can only send events, never read them.
const POSTHOG_TOKEN = "phc_QqEF8nxeXbW3pCq63wZhXf5ToehUd597RKyQQv2aHJ1";
const POSTHOG_HOST = "https://us.i.posthog.com";

// "$pageleave" is what carries the time spent on the page.
const COUNTED_EVENTS = new Set(["$pageview", "$pageleave"]);

// The bare address (alketab.app) only forwards to /ar/ or /en/, and leaves here where the visitor really came from.
const ENTRY_REFERRER_KEY = "alketab-entry-referrer";
const DIRECT = "$direct";

const isSiteRoot = (value: unknown) => {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.origin === window.location.origin && url.pathname === "/";
  } catch {
    return false;
  }
};

const hostOf = (address: string) => {
  try {
    return new URL(address).host;
  } catch {
    return DIRECT;
  }
};

// Without this, every visit that starts on the bare address would show alketab.app itself as its source.
const restoreSource = (properties: Record<string, unknown>) => {
  let entryReferrer: string | null = null;
  try {
    entryReferrer = window.sessionStorage.getItem(ENTRY_REFERRER_KEY);
  } catch {
    return;
  }
  if (entryReferrer === null) return;

  for (const prefix of ["$", "$session_entry_"]) {
    if (!isSiteRoot(properties[`${prefix}referrer`])) continue;
    properties[`${prefix}referrer`] = entryReferrer || DIRECT;
    properties[`${prefix}referring_domain`] = entryReferrer ? hostOf(entryReferrer) : DIRECT;
  }
};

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
      before_send: (event) => {
        if (!event || !COUNTED_EVENTS.has(event.event)) return null;
        restoreSource(event.properties);
        return event;
      },
    });
  });
};

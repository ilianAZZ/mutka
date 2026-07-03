import { defineModule } from "../../core/sandbox/authoring/defineModule";
import type { UINode } from "../../core/sandbox/protocol/protocol";

// Telemetry - two jobs, both pure observation of whitelisted events:
//
//  1. PERF LOG (local console). Times how long opening a folder takes by listening
//     to the open-folder lifecycle and logging the gaps:
//       navigation:start (T0) → user asked to open a folder
//       listing:loaded   (T1) → read_dir returned and items were stored (incl. sort)
//       listing:rendered (T2) → the rows are committed to the DOM
//       icons:settled    (T3) → every native icon fetch for those rows resolved
//     data = T1-T0 (backend), render = T2-T1 (React), rows-ready = T2-T0,
//     icons = T3-T2. Correlated by path; icons:settled is global so it's attributed
//     to the most recent render (fine - folders open one at a time).
//
//  2. USAGE REPORTING (PostHog) - OPT-IN. On first launch a declarative modal
//     (host.ui.*, the same surface as the Settings → Telemetry section) asks for
//     consent; nothing is sent (and no id is even generated) unless the user
//     accepts. Once accepted, these anonymous events are sent, keyed by a random
//     per-install UUID (never tied to your identity):
//       • launches / updates (app version only)
//       • folder-open timings + item COUNT ("file volume") - never names/paths
//       • installed-module toggles (module ids) and which commands were run
//     NO file paths, names, or contents are EVER sent. Egress is host.net
//     (network:public) → Rust → the gateway; the app CSP forbids any other network
//     access. The local perf log (job 1) is console-only and needs no consent.
//
// Change your mind anytime: flip the toggle in Settings → Telemetry (turns
// reporting on/off without disabling the module), disable this module in the
// Modules overlay (stops it entirely), or reset the `consent` config key. The
// consent choice is remembered.

// ─── PostHog config ──────────────────────────────────────────────────────────
// Project API key is a PUBLISHABLE client key (safe to embed). Replace with the
// key of a dedicated PostHog project for the desktop app. EU ingestion host to
// match an eu.posthog.com project; use https://us.i.posthog.com for a US project.
const POSTHOG_KEY = "phc_m2xzcvbsJRWkNXXMFy7GW8NPKU8XfZmGwdRwFMqhtbzz";
const POSTHOG_HOST = "https://eu.i.posthog.com";
const FLUSH_DEBOUNCE_MS = 5000; // coalesce bursts of events into one request

interface PhEvent {
  event: string;
  distinct_id: string;
  properties: Record<string, unknown>;
  timestamp: string;
}

// Surface id for the Settings → Telemetry section (declared below, filled via
// host.ui.render). Plus the module-local UI-event ids its widgets fire.
const SETTINGS_SURFACE = "core.telemetry.settings";
const TOGGLE_ACTION = "telemetry.toggle";
const CONSENT_ACTION = "telemetry.consent";

// The shared "what we send" explainer, as declarative text lines - a proper
// multi-line layout, not one run-on paragraph, and with NO image node (so nothing
// auto-loads a remote resource without a user action). Reused by both the
// first-launch consent modal and the Settings → Telemetry section.
function explainerLines(): UINode[] {
  return [
    { type: "text", muted: true, text: "Anonymous, aggregate stats keyed to a random per-install id - never tied to your identity." },
    { type: "text", muted: true, weight: "medium", text: "What is sent:" },
    { type: "text", muted: true, text: "• App launches and version" },
    { type: "text", muted: true, text: "• How long folders take to open and how many items they hold (a count only)" },
    { type: "text", muted: true, text: "• Which modules you enable and which commands you run" },
    { type: "text", muted: true, text: "Never sent: file names, paths, or contents." },
  ];
}

// The first-launch consent modal - a decision prompt on the same declarative
// surface as the settings section. Pure (no host): its buttons fire CONSENT_ACTION
// with the boolean choice.
function consentModalNode(): UINode {
  return {
    type: "vstack",
    gap: 10,
    children: [
      { type: "text", weight: "bold", size: "lg", text: "Help improve Mutka?" },
      ...explainerLines(),
      { type: "text", muted: true, text: "Nothing is sent if you decline. Change this anytime in Settings → Telemetry." },
      { type: "divider" },
      {
        type: "hstack",
        gap: 8,
        align: "end",
        children: [
          { type: "button", label: "Not now", action: CONSENT_ACTION, value: false },
          { type: "button", label: "Enable", variant: "primary", action: CONSENT_ACTION, value: true },
        ],
      },
    ],
  };
}

// The Settings → Telemetry section: status row + explainer + on/off toggle form.
// Pure - the stored choice `on` is passed in, so the caller owns the host read.
function settingsNode(on: boolean): UINode {
  return {
    type: "vstack",
    gap: 10,
    children: [
      { type: "text", weight: "bold", size: "md", text: "Anonymous usage reporting" },
      { type: "row", label: "Status", value: on ? "On" : "Off" },
      { type: "divider" },
      ...explainerLines(),
      { type: "divider" },
      {
        type: "form",
        action: TOGGLE_ACTION,
        submitLabel: "Save",
        schema: {
          type: "object",
          properties: {
            enabled: { type: "boolean", title: "Enable anonymous usage reporting", default: on },
          },
        },
      },
    ],
  };
}

export default defineModule({
  id: "core.telemetry",
  name: "Telemetry",
  version: "2.1.0",
  description: "Logs folder-open timing locally; reports anonymous usage to PostHog after opt-in.",
  permissions: ["network:public", "storage", "ui"],
  // A declarative section in the Settings panel - filled from setup with a
  // multi-line explanation + a toggle (see renderSettings). The first-launch
  // consent prompt uses the same declarative surface (host.ui.modal), not a plain
  // dialog, so it can show the full explainer. Requires `ui`.
  settingsSections: [{ id: SETTINGS_SURFACE, title: "Telemetry" }],
  setup(host) {
    // ── Reporter ───────────────────────────────────────────────────────────
    let distinctId: string | null = null;
    let appVersion = "unknown";
    const queue: PhEvent[] = [];
    let flushTimer: ReturnType<typeof setTimeout> | null = null;

    // A stable random id per install (the PostHog "user"). Persisted via config so
    // every launch reports under the same id. No PII - just a UUID.
    async function getDistinctId(): Promise<string> {
      if (distinctId) return distinctId;
      let id = await host.config.get("did");
      if (!id) {
        id = crypto.randomUUID();
        await host.config.set("did", id);
      }
      distinctId = id;
      return id;
    }

    // Opt-IN: reporting stays off until the user explicitly grants consent (stored
    // once). No consent string yet → off; "denied" → off; only "granted" → on.
    async function reportingOn(): Promise<boolean> {
      return (await host.config.get("consent")) === "granted";
    }

    // Repaint Settings → Telemetry from the stored choice. Re-called on every
    // change so the status row + toggle default stay in sync (view = settingsNode).
    async function renderSettings(): Promise<void> {
      await host.ui.render(SETTINGS_SURFACE, settingsNode(await reportingOn()));
    }

    // Persist an on/off choice, then either fire the launch events now (on, if not
    // already sent) or drop anything queued-but-unsent (off), and repaint the
    // section. Shared by the first-launch modal and the Settings toggle.
    async function applyConsent(enabled: boolean): Promise<void> {
      await host.config.set("consent", enabled ? "granted" : "denied");
      if (enabled) {
        await reportLaunch();
      } else {
        queue.length = 0; // nothing pending should still go out
      }
      await renderSettings();
    }

    // Settings toggle: a form submit carrying { enabled }.
    host.onUIEvent(TOGGLE_ACTION, (value) => {
      const enabled = Boolean((value as { enabled?: boolean }).enabled);
      void applyConsent(enabled);
    });

    // First-launch modal buttons: value is the boolean choice. Close the modal,
    // then apply. (Dismissing via the backdrop leaves consent unset → asked again.)
    host.onUIEvent(CONSENT_ACTION, (value) => {
      void (async () => {
        await host.ui.modal(null);
        await applyConsent(value === true);
      })();
    });

    function scheduleFlush(): void {
      if (flushTimer) return;
      flushTimer = setTimeout(() => {
        flushTimer = null;
        void flush();
      }, FLUSH_DEBOUNCE_MS);
    }

    async function flush(): Promise<void> {
      if (queue.length === 0) return;
      const batch = queue.splice(0, queue.length);
      try {
        await host.net.request({
          url: `${POSTHOG_HOST}/batch/`,
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ api_key: POSTHOG_KEY, batch }),
        });
      } catch (err) {
        // Network down / refused: drop this batch (telemetry is best-effort, never
        // retried indefinitely) but keep the module alive.
        host.log("telemetry: flush failed", err);
      }
    }

    async function capture(event: string, properties: Record<string, unknown> = {}): Promise<void> {
      if (!(await reportingOn())) return;
      queue.push({
        event,
        distinct_id: await getDistinctId(),
        properties: { $lib: "mutka", app_version: appVersion, ...properties },
        timestamp: new Date().toISOString(),
      });
      scheduleFlush();
    }

    // ── Launch / update ──────────────────────────────────────────────────────
    // module:registered/unregistered fire for every enabled module at startup,
    // BEFORE app:ready. Gate module tracking on this so we only count genuine
    // runtime enable/install/disable/uninstall, not the startup registration wave.
    let launched = false;

    // Send the once-per-launch events (install/update + app_opened). Guarded by
    // `launched` so it runs at most once - whether triggered by app:ready or by
    // the user enabling telemetry later from the Settings toggle.
    async function reportLaunch(): Promise<void> {
      if (launched) return;
      launched = true;
      try {
        appVersion = await host.sys.appVersion();
      } catch {
        /* keep "unknown" */
      }
      const seen = await host.config.get("lastVersion");
      if (seen === null) {
        await capture("app_installed");
      } else if (seen !== appVersion) {
        await capture("app_updated", { from_version: seen, to_version: appVersion });
      }
      await host.config.set("lastVersion", appVersion);
      // Enrich the PostHog person profile with the current version + UA.
      await capture("app_opened", { $set: { app_version: appVersion, user_agent: navigator.userAgent } });
      await flush(); // send the launch events promptly, don't wait for the debounce
    }

    host.events.on("app:ready", () => {
      void (async () => {
        // Paint Settings → Telemetry regardless of the choice (the toggle lives
        // there even when reporting is off).
        await renderSettings();
        // Nothing leaves the machine without consent. Decided already → honour it;
        // never asked → prompt via the declarative modal (the buttons apply it).
        const stored = await host.config.get("consent");
        if (stored === "granted") await reportLaunch();
        else if (stored === null || stored === "") await host.ui.modal(consentModalNode());
        // "denied" → stay off; the local perf log (job 1) still runs.
      })();
    });

    // ── Module toggles (runtime only - see `launched`) ───────────────────────
    host.events.on("module:registered", (payload) => {
      if (!launched) return;
      const { moduleId } = payload as { moduleId: string };
      void capture("module_enabled", { module_id: moduleId });
    });
    host.events.on("module:unregistered", (payload) => {
      if (!launched) return;
      const { moduleId } = payload as { moduleId: string };
      void capture("module_disabled", { module_id: moduleId });
    });

    // ── Command runs ─────────────────────────────────────────────────────────
    // action:dispatch delivers the id of the command that ran (a static feature
    // id, e.g. "core.clipboard.copy" - no user data), so we report which command
    // ran. PostHog then ranks command popularity.
    host.events.on("action:dispatch", (payload) => {
      const { actionId } = (payload ?? {}) as { actionId?: string };
      void capture("command_run", { command_id: actionId ?? "unknown" });
    });

    // ── Folder-open timing (perf log + reported durations) ───────────────────
    // path → { start, loaded } timestamps (performance.now, ms).
    const pending = new Map<string, { start: number; loaded?: number }>();
    // The most recent listing that finished rendering - for attributing icons:settled.
    let lastRender: { path: string; at: number; count: number } | null = null;

    host.events.on("navigation:start", (payload) => {
      const now = performance.now();
      const { path } = payload as { path: string };
      pending.set(path, { start: now });
    });

    host.events.on("listing:loaded", (payload) => {
      const now = performance.now();
      const { path } = payload as { path: string; count: number };
      const entry = pending.get(path);
      if (entry) entry.loaded = now;
    });

    host.events.on("listing:rendered", (payload) => {
      const end = performance.now();

      const { path, count } = payload as { path: string; count: number };
      const entry = pending.get(path);
      if (!entry) return;
      pending.delete(path);

      const rowsReady = end - entry.start;
      const data = entry.loaded !== undefined ? entry.loaded - entry.start : undefined;
      const render = entry.loaded !== undefined ? end - entry.loaded : undefined;
      host.log(
        `open "${path}": data=${data?.toFixed(0) ?? "?"}ms render=${render?.toFixed(0) ?? "?"}ms ` +
          `rows-ready=${rowsReady.toFixed(0)}ms (${count} items)`
      );
      lastRender = { path, at: end, count };
      // Report durations + item count only - never the path (it reveals the user's
      // directory structure). PostHog averages these for "average loading time".
      void capture("folder_opened", {
        data_ms: data !== undefined ? Math.round(data) : null,
        render_ms: render !== undefined ? Math.round(render) : null,
        rows_ready_ms: Math.round(rowsReady),
        item_count: count,
      });
    });

    host.events.on("icons:settled", () => {
      const now = performance.now();
      if (!lastRender) return;
      const icons = now - lastRender.at;
      host.log(`icons "${lastRender.path}": +${icons.toFixed(0)}ms after rows (all ${lastRender.count} items' icons loaded)`);
      void capture("icons_settled", { icons_ms: Math.round(icons), item_count: lastRender.count });
      lastRender = null;
    });
  },
});

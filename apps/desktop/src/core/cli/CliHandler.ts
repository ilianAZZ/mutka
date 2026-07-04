import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { EventBus } from "../event-bus/EventBus";
import { Events } from "../event-bus/events";
import { ModuleRegistry } from "../module-registry/ModuleRegistry";

interface CliArgs {
  path: string | null;
  picker: boolean;
  run: string | null;
  listActions: boolean;
  cliRunEnabled: boolean;
}

/**
 * Handles CLI arguments after modules are ready.
 * Called once from useAppBridge after `app:ready`.
 */
export async function handleCliArgs(): Promise<void> {
  let args: CliArgs;
  try {
    args = await invoke<CliArgs>("get_cli_args");
  } catch (err) {
    console.error("[CliHandler] get_cli_args failed:", err);
    return;
  }

  if (args.listActions) {
    const actions = ModuleRegistry.getActions();
    const lines = actions.map((a) => `${a.id}  ${a.label}`);
    await invoke("cli_output", { text: lines.join("\n") });
    await invoke("cli_exit", { code: 0 });
    return;
  }

  if (args.picker) {
    EventBus.emit(Events.Cli.picker);
    return;
  }

  if (args.run) {
    if (!args.cliRunEnabled) {
      await invoke("cli_output", { text: "✗ --run is disabled. Enable it in Settings > General > Developer > Enable CLI-run." });
      await invoke("cli_exit", { code: 2 });
      return;
    }
    await ModuleRegistry.executeAction(args.run);
    await invoke("cli_output", { text: `✓ ran ${args.run}` });
    await invoke("cli_exit", { code: 0 });
    return;
  }

  if (args.path) {
    EventBus.emit(Events.Cli.navigate, { path: args.path });
    return;
  }

  // A folder opened via Launch Services / mutka:// can arrive before the webview
  // registers its listener, so drain the buffer once here at startup too.
  await drainPendingOpen();
}

/**
 * Navigate to any folder opened via Launch Services (Mutka set as the folder
 * handler) or a mutka:// deep link. Draining empties the Rust-side buffer
 * atomically, so it is safe to call from both the startup path and the event.
 */
async function drainPendingOpen(): Promise<void> {
  let paths: string[];
  try {
    paths = await invoke<string[]>("take_pending_open");
  } catch (err) {
    console.error("[CliHandler] take_pending_open failed:", err);
    return;
  }
  // Last wins: opening several folders at once lands on the most recent.
  const path = paths.at(-1);
  if (path) {
    EventBus.emit(Events.Cli.navigate, { path });
  }
}

/**
 * Listen for folders opened while Mutka is already running. Rust emits a bare
 * `open:paths` ping; the actual paths are pulled with `take_pending_open`.
 */
export async function listenForOpenedPaths(): Promise<void> {
  await listen("open:paths", () => {
    void drainPendingOpen();
  });
}

/**
 * Listen for CLI args forwarded from a second instance (single-instance plugin).
 * The second instance's argv arrives as a string[] via the `cli:forwarded-args` event.
 * Reads cliRunEnabled from the CliArgs captured at startup.
 */
export async function listenForForwardedArgs(): Promise<void> {
  let cliRunEnabled = false;
  try {
    const args = await invoke<CliArgs>("get_cli_args");
    cliRunEnabled = args.cliRunEnabled;
  } catch (err) {
    console.warn("[CliHandler] listenForForwardedArgs: failed to read cli-run setting, defaulting to disabled:", err);
  }

  listen<string[]>("cli:forwarded-args", (event) => {
    const argv = event.payload;
    // Simple parsing: look for known flags in the forwarded argv.
    const pickerIdx = argv.indexOf("--picker");
    const runIdx = argv.indexOf("--run");

    if (pickerIdx !== -1) {
      EventBus.emit(Events.Cli.picker);
      return;
    }

    if (runIdx !== -1 && argv[runIdx + 1]) {
      // Only execute if CLI-run is explicitly enabled in settings - a forwarded
      // --run from any local process must not drive actions on the running window
      // by default (Keychain-backed, not easily exploitable via command-line flags).
      if (cliRunEnabled) ModuleRegistry.executeAction(argv[runIdx + 1]);
      return;
    }

    // Positional path: first arg that doesn't start with `-`
    const path = argv.find((a) => !a.startsWith("-"));
    if (path) {
      EventBus.emit(Events.Cli.navigate, { path });
    }
  });
}

/**
 * Output a picker result to stdout and exit.
 */
export async function outputPickerResult(path: string | null): Promise<void> {
  if (path) {
    await invoke("cli_output", { text: path });
    await invoke("cli_exit", { code: 0 });
  } else {
    await invoke("cli_exit", { code: 1 });
  }
}

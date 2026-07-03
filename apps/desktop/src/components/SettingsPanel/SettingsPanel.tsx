import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { invoke } from "@tauri-apps/api/core";
import type { ThemePreference } from "../../core/theme-manager/theme-manager.types";
import { ThemeManager } from "../../core/theme-manager/ThemeManager";
import { ShortcutManager, type KeyBinding } from "../../core/shortcut-manager/ShortcutManager";
import { ModuleRegistry } from "../../core/module-registry/ModuleRegistry";
import { ViewStore } from "../../core/stores/ViewStore";
import { ModulesStore } from "../../core/stores/ModulesStore";
import { NotificationStore } from "../../core/stores/NotificationStore";
import { DeclarativePanel } from "../Declarative/DeclarativePanel";
import { UpdateController, type UpdateState } from "../../update";
import "./SettingsPanel.css";

interface SettingsPanelProps {
  onClose: () => void;
}

/** "menu" = the section list; otherwise a sub-page key. */
type Page = "menu" | "general" | "keyboard" | `mod:${string}`;

const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: "system", label: "Auto" },
  { value: "light",  label: "Light" },
  { value: "dark",   label: "Dark" },
];

const MODIFIER_KEYS = new Set(["Meta", "Shift", "Control", "Alt"]);

function formatShortcut(raw: string | undefined): string {
  if (!raw) return "-";
  return raw
    .replace("meta", "⌘").replace("shift", "⇧").replace("alt", "⌥").replace("ctrl", "⌃")
    .replace("backspace", "⌫").replace("space", "␣").replace(/\+/g, "");
}

/** Left-hand label for the "Check for Updates" row, reflecting controller state. */
function updateStatusLabel(state: UpdateState): string {
  switch (state.status) {
    case "available": return `Update available: ${state.version}`;
    case "downloading": return `Downloading ${state.version}…`;
    case "ready": return "Restarting…";
    case "uptodate": return "You're up to date";
    case "error": return "Update check failed";
    default: return "Software Update";
  }
}

/** A module owns an action when its id is the action id's namespace prefix. */
function ownsAction(moduleId: string, actionId: string): boolean {
  return actionId === moduleId || actionId.startsWith(`${moduleId}.`);
}

export function SettingsPanel({ onClose }: SettingsPanelProps) {
  const [page, setPage] = useState<Page>("menu");
  const [theme, setTheme] = useState<ThemePreference>(ThemeManager.get());
  const [showHidden, setShowHidden] = useState<boolean>(ViewStore.showHidden);
  const [updateState, setUpdateState] = useState<UpdateState>(UpdateController.state);
  const [bindings, setBindings] = useState<KeyBinding[]>(() => ShortcutManager.listBindings());
  const [capturing, setCapturing] = useState<string | null>(null);
  const [cliRunEnabled, setCliRunEnabled] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Built once: a stable action-id → label lookup for the keybind rows.
  const labels = useMemo(
    () => new Map(ModuleRegistry.getActions().map((a) => [a.id, a.label])),
    [],
  );

  // Modules that contribute a settings section get their own sub-page.
  const modulePages = useMemo(() => {
    const sections = ModuleRegistry.getSettingsSections();
    return ModuleRegistry.getModuleInfo()
      .map((m) => ({ ...m, sections: sections.filter((s) => s.moduleId === m.id) }))
      .filter((m) => m.sections.length > 0);
  }, []);

  useEffect(() => UpdateController.subscribe(setUpdateState), []);

  useEffect(() => {
    const initCliRunEnabled = async () => {
      try {
        const args = await invoke<{ cliRunEnabled: boolean }>("get_cli_args");
        setCliRunEnabled(args.cliRunEnabled);
      } catch (err) {
        console.error("[SettingsPanel] Failed to read CLI-run setting:", err);
        NotificationStore.error("Failed to read CLI-run setting", String(err));
      }
    };
    void initCliRunEnabled();
  }, []);

  const refreshBindings = useCallback(() => setBindings(ShortcutManager.listBindings()), []);

  const handleTheme = useCallback((pref: ThemePreference) => { setTheme(pref); ThemeManager.set(pref); }, []);
  const handleShowHidden = useCallback((value: boolean) => { setShowHidden(value); ViewStore.setShowHidden(value); }, []);
  const handleCliRunEnabled = useCallback(async (value: boolean) => {
    try {
      await invoke("set_cli_run_enabled", { enabled: value });
      setCliRunEnabled(value);
      NotificationStore.success(
        value ? "CLI-run enabled" : "CLI-run disabled",
        value ? "⚠️ Local processes can now run actions via --run" : "Restore the default, safer setting"
      );
    } catch (err) {
      console.error("[SettingsPanel] Failed to save CLI-run setting:", err);
      NotificationStore.error("Failed to save CLI-run setting", String(err));
    }
  }, []);

  // Capture the next key combo while rebinding an action.
  useEffect(() => {
    if (!capturing) return;
    const handler = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Escape") { setCapturing(null); return; }
      if (MODIFIER_KEYS.has(e.key)) return;
      ShortcutManager.setOverride(capturing, ShortcutManager.eventToShortcut(e));
      setCapturing(null);
      refreshBindings();
    };
    window.addEventListener("keydown", handler, true);
    return () => window.removeEventListener("keydown", handler, true);
  }, [capturing, refreshBindings]);

  // Escape backs out one level (sub-page → menu → close), unless capturing.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || capturing) return;
      setPage((p) => { if (p === "menu") { onClose(); return p; } return "menu"; });
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose, capturing]);

  const resetOne = useCallback((actionId: string) => { ShortcutManager.setOverride(actionId, null); refreshBindings(); }, [refreshBindings]);
  const resetAll = useCallback(() => { ShortcutManager.resetOverrides(); refreshBindings(); }, [refreshBindings]);

  const exportBindings = useCallback(() => {
    const blob = new Blob([ShortcutManager.exportOverrides()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "mutka-keybinds.json"; a.click();
    URL.revokeObjectURL(url);
  }, []);

  const importBindings = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try { ShortcutManager.importOverrides(await file.text()); refreshBindings(); }
    catch (err) { console.error("[SettingsPanel] import keybinds failed:", err); }
    e.target.value = "";
  }, [refreshBindings]);

  const renderKeybindRows = (rows: KeyBinding[]) => (
    <div className="keybind-list">
      {rows.map((b) => (
        <div key={b.actionId} className="keybind-row">
          <span className="keybind-label">{labels.get(b.actionId) ?? b.actionId}</span>
          <button
            className={`keybind-chip${capturing === b.actionId ? " keybind-chip--capturing" : ""}${b.isCustom ? " keybind-chip--custom" : ""}`}
            onClick={() => setCapturing(b.actionId)}
            title="Click, then press a new shortcut (Esc to cancel)"
          >
            {capturing === b.actionId ? "Press keys…" : formatShortcut(b.shortcut)}
          </button>
          {b.isCustom && <button className="keybind-reset" onClick={() => resetOne(b.actionId)} title="Reset to default">↩</button>}
        </div>
      ))}
    </div>
  );

  const activeModule = page.startsWith("mod:") ? modulePages.find((m) => `mod:${m.id}` === page) : undefined;
  const title =
    page === "menu" ? "Settings" :
    page === "general" ? "General" :
    page === "keyboard" ? "Keyboard Shortcuts" :
    activeModule?.name ?? "Module";

  return (
    <>
      <div className="settings-backdrop" onClick={onClose} />
      <aside className="settings-panel">
        <div className="settings-header">
          {page !== "menu"
            ? <button className="settings-back" onClick={() => setPage("menu")} title="Back">‹</button>
            : <span style={{ width: 22 }} />}
          <span className="settings-title">{title}</span>
          <button className="settings-close" onClick={onClose} title="Close">✕</button>
        </div>

        <div className="settings-body">
          {page === "menu" && (
            <nav className="settings-nav">
              <button className="settings-nav-row" onClick={() => setPage("general")}>
                <span>General</span><span className="settings-nav-chev">›</span>
              </button>
              <button className="settings-nav-row" onClick={() => setPage("keyboard")}>
                <span>Keyboard Shortcuts</span><span className="settings-nav-chev">›</span>
              </button>
              <button
                className="settings-nav-row"
                onClick={() => { ModulesStore.setOpen(true); onClose(); }}
              >
                <span>Manage Modules…</span><span className="settings-nav-chev">›</span>
              </button>
              {modulePages.length > 0 && <div className="settings-nav-head">Modules</div>}
              {modulePages.map((m) => (
                <button key={m.id} className="settings-nav-row" onClick={() => setPage(`mod:${m.id}`)}>
                  <span>{m.name}</span><span className="settings-nav-chev">›</span>
                </button>
              ))}
            </nav>
          )}

          {page === "general" && (
            <section className="settings-section">
              <div className="settings-row">
                <span className="settings-label">Theme</span>
                <div className="theme-picker" role="group" aria-label="Theme">
                  {THEME_OPTIONS.map(({ value, label }) => (
                    <button key={value} className={`theme-btn${theme === value ? " theme-btn--active" : ""}`}
                      onClick={() => handleTheme(value)} aria-pressed={theme === value}>{label}</button>
                  ))}
                </div>
              </div>
              <div className="settings-row">
                <span className="settings-label">Hidden files</span>
                <div className="theme-picker" role="group" aria-label="Hidden files">
                  <button className={`theme-btn${!showHidden ? " theme-btn--active" : ""}`} onClick={() => handleShowHidden(false)} aria-pressed={!showHidden}>Hide</button>
                  <button className={`theme-btn${showHidden ? " theme-btn--active" : ""}`} onClick={() => handleShowHidden(true)} aria-pressed={showHidden}>Show</button>
                </div>
              </div>
              <div className="settings-row">
                <span className="settings-label">{updateStatusLabel(updateState)}</span>
                <button
                  className="keybind-btn"
                  onClick={() => void UpdateController.check(false)}
                  disabled={updateState.status === "checking" || updateState.status === "downloading"}
                >
                  {updateState.status === "checking" ? "Checking…" : "Check for Updates"}
                </button>
              </div>
              <div className="settings-section-divider"></div>
              <div className="settings-developer-section">
                <h3 className="settings-developer-title">⚠️ Developer</h3>
                <div className="settings-cli-run-warning">
                  <strong>Enable CLI-run</strong> allows any local process to execute actions:
                  <code>mutka --run core.file-ops.delete</code>
                  <p>This is a security decision. Only enable if you understand and accept the risk.</p>
                </div>
                <div className="theme-picker" role="group" aria-label="Enable CLI-run">
                  <button className={`theme-btn${!cliRunEnabled ? " theme-btn--active" : ""}`} onClick={() => void handleCliRunEnabled(false)} aria-pressed={!cliRunEnabled}>Disabled</button>
                  <button className={`theme-btn${cliRunEnabled ? " theme-btn--active" : ""}`} onClick={() => void handleCliRunEnabled(true)} aria-pressed={cliRunEnabled}>Enabled</button>
                </div>
              </div>
            </section>
          )}

          {page === "keyboard" && (
            <section className="settings-section">
              <div className="keybind-actions">
                <button className="keybind-btn" onClick={exportBindings} title="Export to a JSON file">Export</button>
                <button className="keybind-btn" onClick={() => fileInputRef.current?.click()} title="Import from a JSON file">Import</button>
                <button className="keybind-btn" onClick={resetAll} title="Reset all to defaults">Reset all</button>
                <input ref={fileInputRef} type="file" accept="application/json" hidden onChange={importBindings} />
              </div>
              {renderKeybindRows(bindings)}
            </section>
          )}

          {activeModule && (
            <>
              {activeModule.sections.map((s) => (
                <section key={s.id} className="settings-section">
                  <h2 className="settings-section-title">{s.title}</h2>
                  <DeclarativePanel moduleId={s.moduleId} surfaceId={s.id} emptyHint="This module has no settings yet." />
                </section>
              ))}
              {(() => {
                const rows = bindings.filter((b) => ownsAction(activeModule.id, b.actionId));
                return rows.length > 0 ? (
                  <section className="settings-section">
                    <h2 className="settings-section-title">Shortcuts</h2>
                    {renderKeybindRows(rows)}
                  </section>
                ) : null;
              })()}
            </>
          )}
        </div>
      </aside>
    </>
  );
}

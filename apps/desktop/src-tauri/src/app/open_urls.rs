// ─── Launch Services / URL-scheme open ───────────────────────────────────────
// macOS hands the app an `application:openURLs:` event when the user opens a
// folder that Mutka handles (Dock, Spotlight, `open <dir>`, another app's "open
// containing folder") or follows a `mutka://` deep link. Tauri surfaces it as
// `RunEvent::Opened { urls }`. We resolve each URL to a directory and hand it to
// the frontend, which navigates through the same path the CLI uses.
//
// Two delivery moments must both work:
//   * already running  → emit `open:paths`; the live listener drains immediately.
//   * cold launch      → the event can arrive before the webview registers its
//                        listener, so the paths are also parked in `PendingOpen`
//                        and the frontend drains them once after `app:ready`.
// Draining is the single source of truth (it empties the buffer atomically), so a
// duplicate trigger is harmless.

use std::sync::Mutex;
use tauri::{Emitter, Manager};

/// Directories opened via Launch Services / `mutka://` that the frontend has not
/// consumed yet. Drained by `take_pending_open`.
#[derive(Default)]
pub struct PendingOpen(pub Mutex<Vec<String>>);

/// Resolve `RunEvent::Opened` URLs to directory paths, park them, and signal the
/// frontend. Files resolve to their containing folder so navigation always lands
/// on a directory.
pub fn handle_opened(app: &tauri::AppHandle, urls: Vec<url::Url>) {
    let paths: Vec<String> = urls.into_iter().filter_map(url_to_dir).collect();
    if paths.is_empty() {
        return;
    }

    if let Some(state) = app.try_state::<PendingOpen>() {
        if let Ok(mut pending) = state.0.lock() {
            pending.extend(paths.iter().cloned());
        }
    }

    if let Some(window) = app.get_webview_window("main") {
        let _ = window.set_focus();
        let _ = window.emit("open:paths", ());
    }
}

/// Drain the pending opens. Called once by the frontend after `app:ready` (cold
/// launch) and on every `open:paths` event (already running).
#[tauri::command]
pub fn take_pending_open(state: tauri::State<'_, PendingOpen>) -> Vec<String> {
    match state.0.lock() {
        Ok(mut pending) => std::mem::take(&mut *pending),
        Err(_) => Vec::new(),
    }
}

/// `file:///Users/me/Downloads` or `mutka:///Users/me/Downloads` → the directory
/// to navigate to. A file resolves to its parent; a missing path is dropped.
fn url_to_dir(url: url::Url) -> Option<String> {
    let raw = match url.scheme() {
        "file" => url.to_file_path().ok()?,
        // A `mutka://` link carries the path in the URL path component; percent
        // decoding restores spaces and other escaped bytes.
        "mutka" => {
            let decoded = percent_encoding::percent_decode_str(url.path())
                .decode_utf8_lossy()
                .into_owned();
            if decoded.is_empty() {
                return None;
            }
            std::path::PathBuf::from(decoded)
        }
        _ => return None,
    };

    let dir = if raw.is_dir() {
        raw
    } else {
        raw.parent()?.to_path_buf()
    };

    let resolved = std::fs::canonicalize(&dir).unwrap_or(dir);
    Some(resolved.to_string_lossy().into_owned())
}

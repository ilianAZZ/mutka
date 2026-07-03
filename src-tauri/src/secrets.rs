// ─── Keychain (the `secrets` capability) ─────────────────────────────────────
// Stores credentials in the macOS Keychain instead of plaintext localStorage.
// `service` is namespaced per module by the gateway (e.g. "mutka.core.webdav").

#[tauri::command]
pub fn secret_set(service: String, account: String, password: String) -> Result<(), String> {
    let entry = keyring::Entry::new(&service, &account).map_err(|e| e.to_string())?;
    entry.set_password(&password).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn secret_get(service: String, account: String) -> Result<Option<String>, String> {
    let entry = keyring::Entry::new(&service, &account).map_err(|e| e.to_string())?;
    match entry.get_password() {
        Ok(password) => Ok(Some(password)),
        Err(keyring::Error::NoEntry) => Ok(None),
        Err(e) => Err(e.to_string()),
    }
}

#[tauri::command]
pub fn secret_delete(service: String, account: String) -> Result<(), String> {
    let entry = keyring::Entry::new(&service, &account).map_err(|e| e.to_string())?;
    match entry.delete_password() {
        Ok(()) | Err(keyring::Error::NoEntry) => Ok(()),
        Err(e) => Err(e.to_string()),
    }
}

// ─── CLI-run setting (stored in Keychain) ─────────────────────────────────────
// Whether to allow --run <action> to execute. Stored in Keychain under
// ("mutka.cli", "run-enabled"). Read on startup and passed to the frontend.

pub fn cli_run_enabled_from_keychain() -> bool {
    let entry = keyring::Entry::new("mutka.cli", "run-enabled");
    match entry {
        Ok(e) => match e.get_password() {
            Ok(val) => val == "true",
            Err(_) => false,
        },
        Err(_) => false,
    }
}

#[tauri::command]
pub fn set_cli_run_enabled(enabled: bool) -> Result<(), String> {
    let entry = keyring::Entry::new("mutka.cli", "run-enabled").map_err(|e| e.to_string())?;
    entry
        .set_password(if enabled { "true" } else { "false" })
        .map_err(|e| e.to_string())
}

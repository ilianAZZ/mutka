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

/// Delete EVERY credential stored under `service` (all accounts), used when a
/// module is uninstalled so it leaves nothing behind in the Keychain. The gateway
/// namespaces each module's secrets under service = `mutka.<id>`, but individual
/// account keys are module-chosen and not tracked, so we delete by service in one
/// SecItemDelete rather than per-key. Missing items are success.
#[tauri::command]
pub fn secret_delete_all(service: String) -> Result<(), String> {
    #[cfg(target_os = "macos")]
    unsafe {
        use std::ffi::{c_void, CString};
        type Id = *mut objc::runtime::Object;
        type CFTypeRef = *const c_void;

        // Security.framework: generic-password class + the query attribute keys,
        // plus SecItemDelete. The kSec* constants are CFStringRefs (toll-free
        // bridged to NSString*, so usable directly as dictionary keys/values).
        #[link(name = "Security", kind = "framework")]
        extern "C" {
            static kSecClass: CFTypeRef;
            static kSecClassGenericPassword: CFTypeRef;
            static kSecAttrService: CFTypeRef;
            fn SecItemDelete(query: CFTypeRef) -> i32;
        }

        let c = CString::new(service).map_err(|e| e.to_string())?;
        let ns_service: Id = msg_send![class!(NSString), stringWithUTF8String: c.as_ptr()];
        // { kSecClass: kSecClassGenericPassword, kSecAttrService: <service> }
        let query: Id = msg_send![class!(NSMutableDictionary), dictionary];
        let _: () = msg_send![query, setObject: kSecClassGenericPassword as Id forKey: kSecClass as Id];
        let _: () = msg_send![query, setObject: ns_service forKey: kSecAttrService as Id];

        const ERR_SEC_ITEM_NOT_FOUND: i32 = -25300;
        match SecItemDelete(query as CFTypeRef) {
            0 | ERR_SEC_ITEM_NOT_FOUND => Ok(()),
            status => Err(format!("SecItemDelete failed: {}", status)),
        }
    }
    #[cfg(not(target_os = "macos"))]
    {
        let _ = service;
        Ok(())
    }
}

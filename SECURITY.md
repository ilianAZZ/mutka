# Security Policy

## Reporting a vulnerability

Please report security issues **privately** - do not open a public issue for anything
exploitable.

- Website: **<https://ilianazz.com>**
- X / Twitter (DM): **<https://x.com/ilianazz_>**

Include repro steps and, if you have one, a proof-of-concept. I'll acknowledge as fast
as I can and credit you (unless you'd rather stay anonymous).

## Supported versions

Only the **latest release** receives security fixes. Update via the in-app updater
(signed + notarized builds).

**The build you download is verified end-to-end - three independent layers guard it from
tampering between my machine and yours.** Nothing here relies on trusting the download host.

- **Apple code signing.** Release bundles are signed with a Developer ID Application
  certificate (`Developer ID Application: Ilian A (Y4VJKT428U)`), so macOS attributes the
  app to a verified developer rather than an anonymous binary. Verify locally with
  `codesign -dv --verbose=4 /Applications/Mutka.app` or `spctl -a -vvv /Applications/Mutka.app`.
- **Apple notarization (stapled).** Every build is submitted to Apple's notary service and
  the resulting ticket is stapled into the bundle, so Gatekeeper opens it with a normal
  double-click (no right-click → Open workaround) and confirms Apple scanned it for known
  malware. CI re-verifies the staple survived the `.dmg` round-trip on the installed copy.
- **Updater signature.** The in-app auto-updater installs an update only if its minisign
  signature verifies against the public key baked into the app - a tampered `latest.json`
  or bundle is rejected, so a compromised release host cannot push you a malicious update.

Both signing steps run in [`.github/workflows/release.yml`](.github/workflows/release.yml);
the updater public key lives in [`apps/desktop/src-tauri/tauri.conf.json`](apps/desktop/src-tauri/tauri.conf.json).

---

## What actually protects you (with the code, not just claims)

Mutka is a free and open-source file explorer whose features are **modules** - including community modules
that run untrusted code. The full six-layer threat model lives at
<https://mutka.app/docs/modules/security>; this section states the guarantees that
matter most, each pointing at the source that enforces them so you can verify rather
than trust.

**No XSS path from a file's name to code execution.** File names, paths, and module
metadata are rendered by React (auto-escaped) - the codebase contains **zero**
`dangerouslySetInnerHTML`/`innerHTML`, and module-supplied images/links are scheme-gated
before render (only `http(s)` or `data:image/…`, so `javascript:`/`file:`/… can't slip
through). A file literally named `<img src=x onerror=…>` shows as inert text.

- Image/link gating: [`apps/desktop/src/module-manager/imageSrc.ts`](apps/desktop/src/module-manager/imageSrc.ts)
- Declarative module UI is data (a `UINode` tree), never markup: [`apps/desktop/src/core/sandbox/protocol/protocol.ts`](apps/desktop/src/core/sandbox/protocol/protocol.ts), [`apps/desktop/src/components/Declarative/DeclarativeView.tsx`](apps/desktop/src/components/Declarative/DeclarativeView.tsx)
- Strict production CSP (no `unsafe-inline`/`unsafe-eval`, `connect-src` limited to the
  Tauri IPC, `object-src 'none'`, `frame-src 'none'`): [`apps/desktop/src-tauri/tauri.conf.json`](apps/desktop/src-tauri/tauri.conf.json)

**Untrusted modules are physically isolated.** Community modules run in a Web Worker with
no DOM, no `invoke`, no core reference; every privileged call crosses one permission
gateway. A denied permission isn't just refused - it's unreachable.

- Gateway: [`apps/desktop/src/core/sandbox/gateway/gateway.ts`](apps/desktop/src/core/sandbox/gateway/gateway.ts), capabilities: [`apps/desktop/src/core/sandbox/gateway/capabilities.ts`](apps/desktop/src/core/sandbox/gateway/capabilities.ts)

**Modules can't make their own network calls.** The only egress is the host-proxied
`net` capability; the CSP blocks `fetch`/`WebSocket`/remote `import()` in the worker realm.
Network is two least-privilege tiers (`network:public` = HTTPS to public domains only,
https enforced; `network:local` = private IP/localhost), classified and enforced in Rust.

- [`apps/desktop/src-tauri/src/net/http.rs`](apps/desktop/src-tauri/src/net/http.rs)

**`~/.mutka` (installed modules + config) can't be written by the generic file commands**,
so a module with `fs:write` can't drop a new fully-privileged module that auto-loads next
launch. [`apps/desktop/src-tauri/src/fs/ops.rs`](apps/desktop/src-tauri/src/fs/ops.rs)

**Launching apps is its own permission.** `open`/`open -a` (which run applications) require
`launch`, split out from `fs:read` so a "read files" grant can't silently execute code.
[`apps/desktop/src/core/sandbox/gateway/capabilities.ts`](apps/desktop/src/core/sandbox/gateway/capabilities.ts)

**Uninstalling a module leaves nothing behind** - its Keychain secrets and config/cache are
purged. [`apps/desktop/src/module-manager/ModuleManager.ts`](apps/desktop/src/module-manager/ModuleManager.ts)

**Telemetry is opt-in and anonymous.** Nothing is sent (and no id is generated) until you
accept a first-launch prompt; it carries app version, folder-open timings + item counts
(never names/paths/contents), enabled modules, and commands run - no more.
[`apps/desktop/src/sandbox-builtins/system/telemetry.ts`](apps/desktop/src/sandbox-builtins/system/telemetry.ts)

---

## Known limitations (by design - read before trusting a module)

**Permissions bound the *kind* of operation, not *which files*.** `fs:read` / `fs:write`
apply to **your entire home directory**, not a sandboxed subfolder - this is a file
explorer, so full filesystem access is intentional. Granting `fs:write` to a module means
it can modify or delete *any* file you can, including `~/.ssh`, `~/Library`, and Documents.
The permission dialog tells you *what a module can do*, not *where it's confined* - there is
no path confinement. Treat installing a community module with `fs:write`, `secrets`,
`launch`, or `network:*` as running its code with your account's reach. Only install
modules you'd trust with that.

**`network:public` validates the hostname, not the resolved IP (DNS rebinding).** A public
domain that resolves to a private/link-local address (e.g. `169.254.169.254`) isn't caught
by the public tier, because we deliberately don't pin resolved IPs. Reaching genuinely
local targets still requires the separate `network:local` grant. See the residual note in
[`apps/desktop/src-tauri/src/net/http.rs`](apps/desktop/src-tauri/src/net/http.rs).

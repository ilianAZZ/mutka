# Security Policy

## Reporting a vulnerability

Please report security issues **privately** — do not open a public issue for anything
exploitable.

- Email: **ilian572@gmail.com**
- X / Twitter (DM): **https://x.com/ilianazz_**

Include repro steps and, if you have one, a proof-of-concept. I'll acknowledge as fast
as I can and credit you (unless you'd rather stay anonymous).

## Supported versions

Only the **latest release** receives security fixes. Update via the in-app updater
(signed + notarized builds).

---

## What actually protects you (with the code, not just claims)

Mutka is a file explorer whose features are **modules** — including community modules
that run untrusted code. The full six-layer threat model lives at
<https://mutka.app/docs/modules/security>; this section states the guarantees that
matter most, each pointing at the source that enforces them so you can verify rather
than trust.

**No XSS path from a file's name to code execution.** File names, paths, and module
metadata are rendered by React (auto-escaped) — the codebase contains **zero**
`dangerouslySetInnerHTML`/`innerHTML`, and module-supplied images/links are scheme-gated
before render (only `http(s)` or `data:image/…`, so `javascript:`/`file:`/… can't slip
through). A file literally named `<img src=x onerror=…>` shows as inert text.
- Image/link gating: [`src/module-manager/imageSrc.ts`](src/module-manager/imageSrc.ts)
- Declarative module UI is data (a `UINode` tree), never markup: [`src/core/sandbox/protocol.ts`](src/core/sandbox/protocol.ts), [`src/components/Declarative/DeclarativeView.tsx`](src/components/Declarative/DeclarativeView.tsx)
- Strict production CSP (no `unsafe-inline`/`unsafe-eval`, `connect-src` limited to the
  Tauri IPC, `object-src 'none'`, `frame-src 'none'`): [`src-tauri/tauri.conf.json`](src-tauri/tauri.conf.json)

**Untrusted modules are physically isolated.** Community modules run in a Web Worker with
no DOM, no `invoke`, no core reference; every privileged call crosses one permission
gateway. A denied permission isn't just refused — it's unreachable.
- Gateway: [`src/core/sandbox/gateway.ts`](src/core/sandbox/gateway.ts), capabilities: [`src/core/sandbox/capabilities.ts`](src/core/sandbox/capabilities.ts)

**Modules can't make their own network calls.** The only egress is the host-proxied
`net` capability; the CSP blocks `fetch`/`WebSocket`/remote `import()` in the worker realm.
Network is two least-privilege tiers (`network:public` = HTTPS to public domains only,
https enforced; `network:local` = private IP/localhost), classified and enforced in Rust.
- [`src-tauri/src/http.rs`](src-tauri/src/http.rs)

**`~/.mutka` (installed modules + config) can't be written by the generic file commands**,
so a module with `fs:write` can't drop a new fully-privileged module that auto-loads next
launch. [`src-tauri/src/fs_ops.rs`](src-tauri/src/fs_ops.rs)

**Launching apps is its own permission.** `open`/`open -a` (which run applications) require
`launch`, split out from `fs:read` so a "read files" grant can't silently execute code.
[`src/core/sandbox/capabilities.ts`](src/core/sandbox/capabilities.ts)

**Uninstalling a module leaves nothing behind** — its Keychain secrets and config/cache are
purged. [`src/module-manager/ModuleManager.ts`](src/module-manager/ModuleManager.ts)

**Telemetry is opt-in and anonymous.** Nothing is sent (and no id is generated) until you
accept a first-launch prompt; it carries app version, folder-open timings + item counts
(never names/paths/contents), enabled modules, and commands run — no more.
[`src/sandbox-builtins/telemetry.ts`](src/sandbox-builtins/telemetry.ts)

---

## Known limitations (by design — read before trusting a module)

**Permissions bound the *kind* of operation, not *which files*.** `fs:read` / `fs:write`
apply to **your entire home directory**, not a sandboxed subfolder — this is a file
explorer, so full filesystem access is intentional. Granting `fs:write` to a module means
it can modify or delete *any* file you can, including `~/.ssh`, `~/Library`, and Documents.
The permission dialog tells you *what a module can do*, not *where it's confined* — there is
no path confinement. Treat installing a community module with `fs:write`, `secrets`,
`launch`, or `network:*` as running its code with your account's reach. Only install
modules you'd trust with that.

**`network:public` validates the hostname, not the resolved IP (DNS rebinding).** A public
domain that resolves to a private/link-local address (e.g. `169.254.169.254`) isn't caught
by the public tier, because we deliberately don't pin resolved IPs. Reaching genuinely
local targets still requires the separate `network:local` grant. See the residual note in
[`src-tauri/src/http.rs`](src-tauri/src/http.rs).

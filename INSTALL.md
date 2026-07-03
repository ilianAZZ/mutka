# Mutka - Installation Guide

## Install the app (most people want this)

> macOS only. Releases are signed with a Developer ID and notarized by Apple, so
> they open with a normal double-click.

**One-line install** - downloads the latest release to `/Applications` and adds the
`mutka` CLI to your PATH:

```bash
curl -fsSL https://mutka.app/install/latest.sh | bash
```

That URL redirects to [`scripts/install.sh`](scripts/install.sh) so you can read it
first. Re-run any time to update.

**Manual install** - grab `Mutka_<version>_universal.dmg` from the
[latest release](https://github.com/ilianAZZ/mutka/releases/latest) and drag **Mutka**
into **Applications**.

---

## Build from source

For contributors, or anyone who wants to run Mutka straight from the repo.

### Prerequisites

```bash
# Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source ~/.cargo/env

# Node.js 18+ (via nvm) and pnpm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.0/install.sh | bash
nvm install 20 && nvm use 20
corepack enable pnpm          # or: npm i -g pnpm

# Xcode Command Line Tools (needed to build the Rust/Tauri side)
xcode-select --install
```

### Run and build

```bash
cd mutka
pnpm install        # installs JS deps for every workspace

pnpm tauri dev      # dev server + Tauri window (hot-reload on save)
pnpm tauri build    # production bundle
```

The first `pnpm tauri dev` takes a few minutes while Cargo compiles Tauri; later runs
are fast (instant for TS/CSS, a few seconds for Rust changes). The production bundle
lands at `apps/desktop/src-tauri/target/release/bundle/macos/Mutka.app`.

---

## Going further

- **Contributing to the core** (architecture, adding a Tauri command, conventions):
  start with [`CLAUDE.md`](CLAUDE.md) and the per-directory `CLAUDE.md` files.
- **Writing a module** (the `defineModule` API, the `host` surface, permissions): the
  canonical guide is [Writing a Module](https://mutka.app/docs/modules/writing-a-module).
  A built-in is one file under `apps/desktop/src/sandbox-builtins/<domain>/`; a community
  module is the same shape dropped in `~/.mutka/modules/<id>/index.js`, or scaffolded with
  `npm create @mutka-explorer`.

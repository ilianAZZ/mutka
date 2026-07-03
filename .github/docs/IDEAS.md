# Mutka - Ideas & Feature Ledger

List of envisioned modules/features, with their feasibility **against the current core**
(capabilities in `apps/desktop/src/core/sandbox/gateway/capabilities.ts`, Rust commands in `apps/desktop/src-tauri/src/`,
UI vocabulary in `apps/desktop/src/core/sandbox/protocol/protocol.ts`).

Legend:

- ✅ **Possible** - buildable today as a module, zero core change.
- 🟡 **Almost possible** - a core piece is missing (Rust command + capability).
  For each one: what's missing, and the solution I'm working on **within the modular
  architecture** (a module never touches the system except through a permission-gated
  capability).

---

## ✅ Possible today

### Metadata viewer

Shows a file's info: name, path, size, modified date, extension (`FileItem` fields),
**plus** any metadata embedded in the format (photo EXIF, audio ID3 tags, PDF info, video
dimensions…). The module reads the bytes with `host.fs.readBytes` and decodes the format
itself in its worker (the `com.sqlite-browser` pattern), rendered via a declarative
panel/modal.
**Permissions:** `fs:read`, `ui`. **Missing in core:** nothing.

### Conflict popup - Replace / Keep both / Cancel

On a paste to an existing name: detects the conflict (`host.fs.readDir` of the target
folder), offers the choice (`host.dialog.choose`), applies it:
Keep both → `copyFiles` (native Finder-style renaming), Replace → `deleteItem` then
`copyFiles`, Cancel → nothing. Finally gives the user the choice they don't have today
(copy silently duplicates).
**Permissions:** `fs:read`, `fs:write`, `dialog`. **Missing in core:** nothing.
*Caveat: "Replace" on copy = delete-then-copy (not atomic); move overwrites natively.*

### Confirmation + copy/move indicator

Confirmation before the operation (`host.dialog.confirm`), an "in progress" spinner via
`host.ui`, and - by looping file by file - **per-file progress** ("12 / 40") and
**cancellation between two files**.
**Permissions:** `fs:read`, `fs:write`, `dialog`, `ui`. **Missing in core:** nothing for
the per-file version. *(Byte-by-byte progress + "hard" cancel is in 🟡.)*

### Recursive search / find-in-folder

Walks the tree (`readDir` recursively), shows a list of clickable results that navigate
(`nav.navigate` / `app.activate`). One of the most expected features of a file explorer.
**Permissions:** `fs:read`, `ui`, `navigation`. **Missing in core:** nothing.

### Batch rename

Renames multiple files via a pattern (numbering, prefix/suffix, regex): selection +
declarative `form` for the pattern + `host.fs.renameItem` loop.
**Permissions:** `fs:write`, `ui`. **Missing in core:** nothing.

### Disk usage / folder size analyzer

Recursive size sum, shown in the status bar or as a "largest items" list (in the spirit of
`com.dir-stats`).
**Permissions:** `fs:read`, `ui`. **Missing in core:** nothing.

### Duplicate finder

Spots identical files by size then hash (`readBytes` + a hash computed in the worker),
lists the duplicate groups.
**Permissions:** `fs:read`, `ui`. **Missing in core:** nothing.
*Caveat: hashing large files in the worker is expensive - prefilter by size.*

### Custom colored tags / labels

Colored labels attached to files, stored in the module's config, shown as a `badge`.
**Permissions:** `storage`, `ui`. **Missing in core:** nothing.
*(REAL Finder tags, however, are in 🟡 - see below.)*

---

## 🟡 Almost possible (small core addition coming)

### Metadata editor

Edit embedded metadata (rewrite a modified EXIF/ID3) or rename. Renaming already works
(`renameItem`), but rewriting modified bytes has no proper capability.
**Missing in core:** an `fs.writeBytes(path, bytes)` capability (backed by a Rust command
that writes a `Uint8Array` to a given path, under `fs:write`). Today `createFile` makes an
empty file and `writeTempFile` only writes to /tmp (only a `writeTempFile` + `moveFiles`
overwrite hack works, and only in the same folder).
**I'm working on:** `fs.writeBytes` gated by `fs:write`, exposed like any other gateway
capability - the module writes its bytes without ever touching `invoke`.

### Trash / Move to Trash

Send to the trash instead of deleting permanently. Today `delete_item` is **irreversible**
(`remove_dir_all`). Safety priority.
**Missing in core:** a Rust `move_to_trash` command (via NSFileManager / the `trash` crate) + an `fs.trash` capability under `fs:write`.
**I'm working on:** exposing `host.fs.trash(path)` via the gateway, keeping `deleteItem`
for hard deletion - the module chooses, the permission stays `fs:write`.

### Zip / unzip archive

Compress a selection, extract an archive.
**Missing in core:** Rust `zip_create` / `zip_extract` commands (the `zip` crate) + a
dedicated capability (e.g. `fs.archive` under `fs:write`, read under `fs:read`).
**I'm working on:** a permission-gated `archive` capability, keeping the format/algorithm
in the worker as much as possible, with disk I/O going through the gateway.

### Copy path to clipboard (text)

`host.board` only handles **files**, not arbitrary text - copying a path as text is
impossible.
**Missing in core:** a text-clipboard capability (`board.writeText` / `readText`) backed by
`clipboard_write_text` on the Rust side, under `clipboard:write` / `clipboard:read`.
**I'm working on:** adding it to the existing `board` group, same permissions, same gateway.

### Byte-by-byte progress + "hard" cancel

A real progress bar on a single large file and cancellation mid-transfer. Today
`copy_files` / `move_files` are single blocking calls: no progress events, no cancel token
(we only have per-file + cancel between files).
**Missing in core:** a streaming Rust copy that emits progress events + a cancel flag, plus
the capabilities to subscribe / cancel.
**I'm working on:** an `fs.copyStream` capability that emits via a whitelisted event and
accepts a cancel handle - without ever exposing `invoke` to the worker.

### Real Finder tags / labels (+ OS metadata)

Read/write real Finder tags, POSIX permissions, **creation** date, extended attributes
(xattr), Spotlight metadata. `FileItem` exposes none of this.
**Missing in core:** Rust commands to read/write xattr + tags (via NSURL resource values /
xattr) and an `fs.metadata` capability (read `fs:read`, write `fs:write`).
**I'm working on:** a permission-gated `metadata` capability returning a serializable
structure - consistent with the rest of the gateway.

### Open terminal here / shell actions

Open a terminal in the current folder, run a command.
**Missing in core:** the `shell` permission exists in the enum but is **backed by no
capability** (reserved). To be designed carefully (dangerous surface).
**I'm working on:** defining a minimal, gated `shell` scope (e.g. "open in Terminal" first),
never an uncontrolled arbitrary exec.

---

## What this implies for the core

The 🟡 items point to a small batch of natural core additions, all to be exposed **the same
way** (Rust command + entry in `capabilities.ts` mapped to a permission, cf.
`apps/desktop/src/core/CLAUDE.md`):

- `fs.writeBytes` - write bytes to a path (`fs:write`)
- `fs.trash` - trash (`fs:write`)
- `board.writeText` / `readText` - text clipboard (`clipboard:*`)
- `fs.archive` - zip/unzip (`fs:write` / `fs:read`)
- `fs.copyStream` - copy with progress + cancel (whitelisted event)
- `fs.metadata` - xattr / tags / dates (`fs:read` / `fs:write`)
- a `shell` scope (to be designed)

Each keeps the invariant: a module touches the system ONLY through a permission-gated
capability, and a worker module never has access to `invoke`.

# Minevex

Minevex is a Minecraft-inspired browser game built with HTML, CSS, and JavaScript.

## Run
Open `docs/index.html` through GitHub Pages or a local static web server.

## Mods — Vex Loader
Minevex uses JSON mod manifests. Open the **MODS** menu, choose **Impor Mod JSON**, then activate the mod and reload the launcher.

- Example mod: [docs/mods/example.json](docs/mods/example.json)
- Guide: [docs/MEMBUAT-MOD.md](docs/MEMBUAT-MOD.md)

Required fields:
- `id`: unique identifier (1–64 characters; letters, numbers, dots, underscores, and hyphens).
- `name`: display name.
- `version`: mod version.
- `code`: JavaScript source executed when the mod is enabled.

Optional fields: `author`, `description`, and `enabled` (defaults to disabled).

The mod API is available as `api` inside the manifest's `code`:
- `api.log(...)`
- `api.notify(message)`
- `api.addMenuAction(label, callback)`
- `api.game.getWorldName()`
- `api.game.getPlayerPosition()`
- `api.game.getBlock(x, y, z)`
- `api.game.setBlock(x, y, z, id)`

**Security:** mod code runs in the Minevex page, not in a security sandbox. Only install mods from sources you trust. Mod code can access browser storage and game data.

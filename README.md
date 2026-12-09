# Minevex

Minevex is a Minecraft-inspired browser game built with HTML, CSS, and JavaScript.

## Run
Open `docs/index.html` through GitHub Pages or a local static web server.

## Mod support
Minevex supports JSON mod manifests. Import a `.json` manifest from the **MOD** menu on the start screen.

Example manifest: [docs/mods/example.json](docs/mods/example.json)

Required fields:
- `id`: unique mod identifier (2–64 characters).
- `name`: display name.
- `version`: mod version.
- `author`: author name.
- `description`: short description.
- `code`: JavaScript source executed when the mod is enabled.

The mod API is available as `api` inside the manifest's `code`:
- `api.log(...)`
- `api.notify(message)`
- `api.on(eventName, callback)`
- `api.emit(eventName, payload)`
- `api.addMenuAction(label, callback)`

Only install mods from sources you trust. Mod code runs in the page and can access browser storage and game data.

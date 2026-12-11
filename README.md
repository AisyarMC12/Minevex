# Minevex

Minevex is an Android-first voxel sandbox prototype written in Rust. Its long-term goal is to provide a Bedrock-inspired gameplay engine with an importer for Minecraft Bedrock resource packs.

## Current foundation

- Rust application using Bevy for 3D rendering.
- A small procedural voxel test scene.
- Initial `.mcpack`/`.zip` manifest reader.
- Resource-pack compatibility is incremental; this is not a full Bedrock engine.

## Build

Install a recent stable Rust toolchain, then run:

```sh
cargo run
```

The initial scene is intended for development on desktop while the Android build pipeline is being added. Android builds will require the Android NDK, an Android SDK, and the appropriate Rust Android target.

## Resource packs

The importer currently reads and validates `manifest.json` from a `.mcpack` or `.zip` archive. Texture atlases, Bedrock geometry, render controllers, Molang, and animation controllers are planned stages and are not yet implemented.

Only use resource packs that you have permission to use. Minevex is an independent project and is not affiliated with Mojang or Microsoft.
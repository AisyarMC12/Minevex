# Minevex

Minevex is an Android-first voxel sandbox project built on the Starling game base. The project aims to provide a Minecraft-inspired experience with support for importing resource packs.

## Latest Android build

The current Android release is **Minevex 0.9.2**, based on **Starling v0.9.2**.

Download the APK that matches your device's CPU architecture from the [GitHub Releases page](https://github.com/AisyarMC12/Minevex/releases):

| APK | Architecture |
|---|---|
| `minevex-0.9.2-arm64-v8a.apk` | 64-bit ARM (ARM64 / arm64-v8a) |
| `minevex-0.9.2-armeabi-v7a.apk` | 32-bit ARM (ARMv7 / armeabi-v7a) |

These are Android APK builds. Choose the 64-bit version for ARM64 devices; use the 32-bit version only if your device requires or supports ARMv7.

## Current foundation

- Android build based on Starling v0.9.2.
- Android APKs are built for ARM64 and ARMv7.
- Minevex application ID: `com.minevex.game`.
- Rust-based game foundation with Bevy rendering.
- Resource-pack import support is under active development.

## Build from source

For a desktop development build, install a recent stable Rust toolchain and run:

```sh
cargo run
```

Android builds are automated with GitHub Actions. The workflow installs the Android SDK/NDK and the required Rust Android targets, then builds, signs, and publishes the APKs.

## Resource packs

Minevex distinguishes between these formats:

- **`.zip`** — Java Edition resource-pack archive.
- **`.mcpack`** — Bedrock Edition resource-pack archive.

The importer currently reads and validates pack manifests. Importing a Bedrock `.mcpack` file does **not** mean that all Bedrock features are supported by the runtime. Bedrock geometry, render controllers, Molang, animation controllers, and other advanced features are not yet fully implemented.

Only use resource packs that you have permission to use. Minevex is an independent project and is not affiliated with Mojang or Microsoft.

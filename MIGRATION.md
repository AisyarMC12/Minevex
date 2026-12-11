# Minevex — Starling migration

This branch prepares Minevex to move from the Bevy prototype to Starling.

## Target

- Base game: Starling (the Android port of Horizon), tracking the upstream `starling` branch.
- Game version: the Minecraft Java Edition version supported by the selected Starling release.
- App identity: Minevex branding, package identity, launcher presentation and release workflow.
- Android target: ARM64 first; validate other ABIs separately.

## Resource-pack compatibility

Starling documents support for Java resource packs. It does **not** currently document native Bedrock `.mcpack` support. Minevex must therefore not label Bedrock packs as natively supported until a compatibility layer exists and has been tested.

Planned compatibility layer:

1. Import `.mcpack` and `.zip` archives without modifying the original file.
2. Read `manifest.json` and identify the pack format and supported modules.
3. Convert compatible Bedrock texture assets and paths into a Java resource-pack layout.
4. Preserve pack metadata where possible and report unsupported features clearly.
5. Add fixtures and tests using redistributable sample packs; do not bundle copyrighted Minecraft assets.

Initial scope: block and item textures. UI textures, entity models, animations, sounds, and other Bedrock-specific features are later compatibility work and must be reported as unsupported until implemented.

## Migration rules

- Keep the existing `main` branch (Bevy prototype) unchanged while migration is developed here.
- Track upstream Starling rather than copying or rewriting its engine.
- Preserve upstream notices, licenses, and Starling additional terms. Review the current upstream license before redistributing modified builds.
- Do not package Minecraft game files. Users must supply their own legally obtained game files as required by Starling.
- Do not claim an APK is ready until the Android build succeeds and the artifact is checked.

## Upstream

- Repository: https://github.com/starling-client/starling
- Branch: `starling`
- Build instructions and Android requirements: upstream README.

## Stages

- [x] Create an isolated migration branch.
- [x] Record the target architecture and Bedrock-pack compatibility boundary.
- [ ] Import/track the Starling source and its required upstream history/notices.
- [ ] Apply Minevex branding and Android application identity.
- [ ] Implement and test Bedrock `.mcpack` / `.zip` conversion.
- [ ] Build and verify an ARM64 APK on CI.
- [ ] Test installation, startup, controls, packs, and gameplay on a physical Android device.

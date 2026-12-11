# Minevex — Starling migration

This branch prepares Minevex to move from the Bevy prototype to Starling.

## Target

- Base game: Starling (the Android port of Horizon), tracked as an upstream Git submodule.
- Upstream branch: `starling`; this repository pins a specific upstream commit for reproducible builds.
- Game version: the Minecraft Java Edition version supported by the selected Starling release.
- App identity: Minevex branding, package identity, launcher presentation and release workflow.
- Android target: ARM64 first; validate other ABIs separately.

## Upstream source integration

Starling is tracked at `./starling-upstream` as a Git submodule, rather than copied into Minevex. This preserves upstream history, notices, and licensing boundaries while making the full source available in a recursive clone.

- Repository: https://github.com/starling-client/starling
- Branch tracked: `starling`
- Pinned upstream commit: `f7104d9e49374e834aa0ff3b76a2b6f8a8ae1e75`
- Clone this branch with source included: `git clone --recurse-submodules --branch starling-migration https://github.com/AisyarMC12/Minevex.git`
- If already cloned: `git submodule update --init --recursive`

The submodule pointer is the first integration step. It does not yet make Minevex's Android package build as Minevex: branding, package identity, build workflow, and device testing remain separate tasks.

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

## Important upstream license conditions

The current Starling license is PolyForm Shield 1.0.0 plus Starling Additional Terms 1.0. A Minevex fork must be treated as a fork under those terms, not as a normal MIT-only dependency.

Before publishing a Minevex build based on Starling, verify and satisfy at least these conditions from the current upstream terms:

- The complete source for each released build is public and free from the day of release.
- The fork, builds, updates and features are free; no ads, paid placement, shop, paid cosmetics, pay-to-win, paid tiers or early access.
- No user-data sale or trade; donations, if any, must be a non-interrupting plain link/button and unlock nothing.
- The whole product shipped with or used to install, start or update the fork must meet the same free/open conditions.
- State that Minevex is based on Starling and link to https://github.com/starling-client/starling.
- Do not use Starling's logo/icon as Minevex branding, or its sign-in, update, telemetry or signing services unless the published policy allows it.
- Include the required copyright notice and the applicable license terms with distributed copies.

This is a release gate. If Minevex cannot meet these conditions, do not distribute a Starling-based Minevex fork; reassess the licensing and obtain qualified legal advice first.

## Stages

- [x] Create an isolated migration branch.
- [x] Record the target architecture and Bedrock-pack compatibility boundary.
- [x] Track the upstream Starling source as a pinned Git submodule.
- [ ] Apply Minevex branding and Android application identity.
- [ ] Implement and test Bedrock `.mcpack` / `.zip` conversion.
- [ ] Build and verify an ARM64 APK on CI.
- [ ] Test installation, startup, controls, packs, and gameplay on a physical Android device.

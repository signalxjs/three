# Changelog

All notable changes to `@sigx/three-rapier` are documented here. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions
follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.1] - 2026-12-24

### Changed

- Released together with `@sigx/three` 0.1.1. No source changes in this package.

## [0.1.0] - 2026-09-18

### Added

- `<Physics>`: lazy Rapier init, world + event queue, children gated on
  `ready`, stepping on `useFixedUpdate` with a sub-step cap, interpolated
  pose writes before the app's frame callbacks, `paused`, reactive `gravity`,
  `debug`, `onReady`.
- `<RigidBody>`: body types, auto-colliders (cuboid / ball / hull / trimesh)
  from mesh descendants relative to the group, mass/damping/gravityScale/
  ccd/sleep/rotation-lock options, initial velocities, collision and sensor
  events, sleep/wake callbacks, `RigidBodyApi` via `ref`.
- `<Collider>`: explicit shapes attached to the enclosing body (queued until
  it exists) or standalone fixed colliders, with events.
- `<Debug>` line renderer, `useRapier()`, `useBodyHandle()`.
- `examples/physics-playground`.

### Changed

- Aligned with sigx core 1.0: peers on `@sigx/reactivity` and `@sigx/runtime-core` at `^1.0.0`.

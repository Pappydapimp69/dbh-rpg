# DBH Reborn — port blueprint

## Mandate
Recreate original BYOND DBH Reborn as a standalone browser game. Source of truth: Google Drive / DBH Revival / BYOND / dbh reborn. No code, assets, content definitions or mechanics copied from existing dbh-rpg branches. Re-import original assets and independently derive conversion tooling. No invented races, quests, balance or world layouts. This is a proposed implementation architecture, not a completed source audit.

## Phase 0 — evidence acquisition
Inventory original directory recursively, including backup variants; identify active project through DME includes. Preserve hashes and provenance. Separate original source, maps, graphics, audio, compiled artifacts and private player data. Never publish player saves or credentials. Record each mechanic with source path, line range, conditions, constants and dependencies. Track unknowns and conflicting versions separately. Recover maps from original map files or authorized runtime export; do not fabricate missing layouts.

## Phase 1 — runtime foundation
Fresh TypeScript browser client, Canvas 2D renderer, fixed-step simulation, explicit BYOND compatibility helpers for rounding, directions, coordinates, tick scheduling, movement and collision. Keep presentation independent of simulation. Implement deterministic random source for reproducible comparisons, without claiming original RNG equivalence. Preserve original names and identifiers. Suggested layout: source-manifest/, tools/, src/compat/, src/sim/, src/world/, src/render/, src/input/, src/ui/, src/net/, assets/, fixtures/, docs/.

## Phase 2 — original assets and world
Decode DMI from original files, preserve state names, direction ordering, frame timing, hotspots, transparency and dimensions. Independently validate palette and pixel packing; report unsupported formats. Import original audio. Parse turf, area, object and mob definitions and map placements. Implement layers, density, visibility, transitions, doors and interactive objects from evidence. Compare reference screenshots where available.

## Phase 3 — characters and persistence
Port original character creation, races, stats, slots, spawn rules, inventory, equipment and save semantics. Use stable identifiers and versioned content; record save contentVersion. Keep original saves separate from public fixtures. Build migrations only when source semantics are understood.

## Phase 4 — combat and power
Translate physical attacks, ki attacks, targeting, power sensing, charge/suppression, damage, cooldowns, death and rewards directly from active DM procedures. Preserve arithmetic and operation order. Record apparent original bugs rather than silently rebalance. Compare reference traces before marking parity.

## Phase 5 — training and transformations
Port training objects, experience, stat growth, mastery, racial requirements, transformation prerequisites, multipliers, drain, reversion and animation triggers. Derive all constants from source. Distinguish original behavior from optional future fixes.

## Phase 6 — remaining gameplay
Enumerate and implement original techniques, unique abilities, NPC interactions, world events, items and progression in dependency order. Do not add substitute quests or content to fill missing evidence.

## Phase 7 — multiplayer and administration
Proposed authoritative server with browser clients, preserving original shared-world behavior. Audit BYOND login, permissions, chat, player interaction, persistence and GM verbs first. Validate server-side commands and permissions; never expose original credentials or administrative secrets. Transport and hosting are platform adaptations, not original mechanics.

## Phase 8 — interface and release
Recreate original HUD, menus, verbs and feedback. Keyboard and gamepad adapters invoke the same simulation commands; controller mappings are an accessibility adaptation. Publish standalone build separately from master. Maintain original-versus-port parity matrix, asset manifest, known deviations and unresolved source gaps.

## Completion rules
Every feature has source evidence, implementation path, status (uninspected / specified / implemented / verified / blocked), and known deviations. Separate compilation, runtime behavior and visual parity. No claim of full port until original feature inventory is complete and all required entries verified or explicitly accepted as deviations. No changes to master or legacy-mechanics. Testing gates are proposed for future implementation; no tests run for this blueprint.

## First execution milestone
Recover active DME include graph, source inventory, original map availability and asset manifest. Commit evidence ledger before building gameplay. Select one original spawn area and character as first playable vertical slice, based on recovered source rather than assumptions.

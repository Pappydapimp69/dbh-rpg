# DBH Reborn — Roadmap V2

## Objective
Recover the mechanical identity of the original BYOND game while retaining the browser implementation and its original assets. Use incremental playable slices, not a wholesale rewrite. Multiplayer remains an unresolved design decision.

## Audit revisions
- Refactor incrementally through playable slices.
- Include save migration and actual reload testing with every state change.
- Define functional, integration and behavioral acceptance criteria before implementation.
- Simulate progression economies and adversarial reward farming.
- Provide immediate feedback for each new mechanic.
- Establish reproducible simulation, canonical state and RNG comparisons.
- Recover legacy source dependencies as needed; distinguish missing evidence from failed tests.

## Architecture
Player input -> simulation controller -> combat, power, progression, world, forms and training -> authoritative state -> renderer/UI, persistence and validation. Extract modules incrementally. Permanent attributes, current power, maximum potential, temporary modifiers and spirit must have explicit semantics.

## Cycles
| Cycle | Scope | Acceptance |
|---|---|---|
| 00 Validation | Integrate existing tests, baseline save fixtures, reproducible gameplay tests, baseline performance | Standard check command executes all required tests |
| 01 Power | Recover formulas, separate potential/expressed power/spirit, charging, suppression, feedback and migration | Form cycling cannot generate free resources |
| 02 Combat | Recover damage formulas, strength/defense/ki scaling, sensing, attacks, counters and depletion | Combat responds consistently to character state |
| 03 Forms | Activation requirements, exclusive states, mastery, drain, forced reversion | Repeated transformations cannot corrupt permanent attributes |
| 04 Progression | Attribute allocation, species growth, training, mastery, farming simulations | Legitimate training remains rewarding without unintended unlimited gains |
| 05 Techniques | Unique abilities, requirements, costs, targeting and environment effects | Every technique has a functional gameplay purpose |
| 06 World | Reactive NPCs, distinct bosses, exploration, terrain, quest paths | Quests remain completable across valid gameplay histories |
| 07 Persistence | Extend existing saves, multiple slots, recovery, backups, long-term progression | Character state survives reloads and migrations |
| 08 Multiplayer | Audit legacy multiplayer, authoritative server options, synchronization and security costs | Documented decision before network development |
| 09 Release | Full playthroughs, keyboard/controller, rendering, performance, deployment | All release-blocking tests pass |

## Continuous requirements
- Record original formulas and intentional deviations.
- Use stable symbolic identifiers and idempotent migrations.
- Include RNG state in canonical replay fingerprints; test timing across frame schedules.
- Synchronize feedback with committed state.
- Tests must detect the specific defect addressed, not merely the presence of code.
- Simulate normal and exploitative behavior.
- Update docs/BLUEPRINT_CLOSURE_LOG.md and follow docs/NEXT_SLICE_CONTRACT.md.
- Keep unverified changes off production; development commits are not release evidence.
- Keep internal roadmap objectives out of player-facing UI.

## Execution loop
Select objective; query Brain/Ellis; recover source and research alternatives; ZGPT design review; implement smallest playable slice; execute tests; audit results; repair failures and retest; commit verified changes and record lessons. Missing or unavailable execution evidence is unverified, not passed or failed.

## Evidence from Ellis retrieval
21 queries across seven audit suggestions returned 48 records including duplicates and irrelevant matches. Direct Brain execution was unavailable; indexed lessons were retrieved through Ellis.
- brain.md#E185: RNG state in regression fingerprints.
- brain.md#E280: missing evidence is unverified.
- brainwork.md#E21: stable RNG stream names.
- od76.md#E16: prevent safe repetition farming.
- od76.md#E26: actual reload tests.
- od76.md#E12: feedback on committed state.
- test.md#E1: schema, reference and gameplay validation.
- test.md#E18: determinism is not correctness.
- sandbox-combined-save-system.md#E2: stable identifiers and idempotent migrations.
- sandbox-combined-realtime-loop.md#E1: consistent simulation timing.
- the-game-prologue.md#E9: avoid history-dependent quest softlocks.

## Current status
Legacy recovery partial; browser implementation exists; power-state module, regression test file and derived HUD committed on legacy-mechanics. Runtime validation pending. Start Cycle 00 by integrating power-state tests into the standard check command and executing the baseline. No cycle is closed by this roadmap commit.

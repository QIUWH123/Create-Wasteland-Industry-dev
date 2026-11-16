# CWI Documentation

Documentation for **Create Wasteland Industry on Minecraft 1.21.1 / NeoForge**.
This index routes contributors to the maintained guide for each subject; it does
not establish that a feature is installed or accepted in a running world.
The original CWI 1.20.1 pack and legacy source projects remain reference material.

## Start Here

1. Read the owning source project's `AGENTS.md` and current handoff, then the
   [shared contributor instructions](../AGENTS.md).
2. For native Java mods, use [Modding Standards](core_mods/MODDING_STANDARDS.md).
   For pack scripts, recipes and data, use
   [Pack And KubeJS Standards](kubejs/DEVELOPMENT_STANDARDS.md).
3. Open the relevant guide below. Feature contracts, dependencies, configuration,
   assets, save/reload limits and verification belong with their owning system.

## Topic Folders

| Folder | Contents |
| --- | --- |
| `kubejs/` | Pack standards, scripting APIs, recipe schemas and tag guide. |
| `core_mods/` | Native-mod/addon guides, shared modding workflow and topic-owned evidence. |
| `design/` | Maintained design guides, reference studies and their evidence. |
| `story/` | Canon, factual decisions and writing guidance; source-book history stays in `history/`. |
| `audit/` | Retained KubeJS and tag inventories with their original scope labels. |

## Pack Scripting And Data

Pack scripting owns production recipes, balance, registrations, tags and
pack-owned resources. Native processing and reusable addon behavior have their
own source projects; do not create a second implementation in pack scripts.

| Guide | Purpose |
| --- | --- |
| [KubeJS Reference](kubejs/kubejs.md) | Main scripting entry point: lifecycle, installed integrations, material lookups, recipe values, generated families, helpers and development workflow. |
| [Script Organization](kubejs/SCRIPT_ORGANIZATION.md) | Current directory ownership, naming and the explicit load-order contract for the approved reorganization. |
| [Events And Builders](kubejs/KUBEJS_EVENTS_AND_BUILDERS.md) | Registration, components, events, interactions, loot, tooltips and recipe viewers. |
| [Recipe API](kubejs/KUBEJS_RECIPE_API.md) | Installed recipe schemas, constructor order, fields, units, defaults and effective item/fluid component contracts. |
| [Recipe Schema Guide](kubejs/KUBEJS_RECIPE_SCHEMA_GUIDE.md) | Schema registration and ownership; distinguishes a serializer schema from a machine implementation. |
| [Tag Reference](kubejs/TAG_REFERENCE.md) | Tag assignments and identified consumers, including dormant integrations, intentional empty groups and audit limits. |

## Native Mods And Reusable Addons

The [mod documentation index](core_mods/INDEX.md) records subsystem ownership and
source-project boundaries. Use each guide's artifact and verification sections
for the reviewed versions; a shared development version does not identify a JAR.

| Guide | Purpose |
| --- | --- |
| [CWI Core](core_mods/core/CWI_CORE.md) | Native machines, hammers, upgrades, world rules, dependencies, assets and maintenance. |
| [Weathered Decoration](core_mods/core/WEATHERED_DECORATION.md) | Core weathered girder/bracket port, native interactions and external textures. |
| [Chain Carriage](core_mods/core/CHAIN_CARRIAGE.md) | Conveyor-driven Create contraptions, usage, native lifecycle and boundaries. |
| [CWI Core API](core_mods/core/CWI_CORE_API.md) | Script-facing builders, events, machine recipes, item properties and addon compatibility. |
| [Gas Pollution](core_mods/core/GAS_POLLUTION.md) | Core gas simulation and startup profiles, exposure, protection, oxygen, saved data and container behavior. |
| [Create Builder JS](core_mods/CREATE_BUILDER_JS.md) | Independent reusable Create builders, events, models, optional integrations and pack API migration limits. |
| [CWI Worldgen](core_mods/CWI_WORLDGEN.md) | Worldgen Dev primary project, installed release, GitHub publication and pending license review for authorized public access, original crystal replacement with Core/pack ownership, asynchronous biome/landform/structure locate with optional range (default 8192) and no total timeout, climate/drainage optimization, density/river/water reuse, concurrent pond planning, installed-optimizer research, automatic verified JAR replacement, water controls and external structure ownership. |
| [Worldgen Terrain And Scenery](core_mods/CWI_WORLDGEN_CLASSIC_TERRAIN.md) | Classic terrain with smaller mountain-owned regions, shorter chains, lower relief, corrected dry river-bank fill, sparser trees on depleted dirt and soil-only ash patches; detailed verification and saved-world behavior. |
| [Worldgen Geode Plus Inventory](core_mods/worldgen/GEODE_PLUS_INVENTORY.md) | Historical code/resource and pack/Core scope, active versus dormant generation, and the installed original crystal replacement. |
| [Worldgen Reference Project](core_mods/CWI_WORLDGEN_REFERENCE.md) | Former Worldgen source and historical artifact evidence, retained as read-only reference. |
| [CWI Optimization](core_mods/CWI_OPTIMIZATION.md) | Scoped machine and optimizer repairs, exact compatibility gates, skipped integrations and verification limits. |
| [CWI Menu](core_mods/CWI_MENU.md) | Title/loading presentation, external resources, interaction/accessibility findings and acceptance limits. |
| [CWI Visual](core_mods/CWI_VISUAL.md) | Native synchronized ash weather, fog/mist, configurable firelight and world colours; measured bookkeeping optimizations for the installed rendering stack. Public GPL-3.0-only source and verified 0.2.5-dev prerelease for installed AsyncParticles .12, with Firelight MIT notices preserved and anonymous downloads checked. |
| [Visual Ash Weather](core_mods/visual/ASH_WEATHER.md) | Indefinite `/weather ashstorm` with clear-only stop, client fog/mist tuning, Particle Rain compatibility and historical verification. |

[Bits n Bobs Research](core_mods/integrations/BITS_N_BOBS.md) documents the
installed upstream addon, its CWI/CBJS integration and static findings. This is
third-party research, separate from owned-mod implementation and runtime acceptance.

## Design And Production Research

Retain research for its reasoning, decisions and source provenance. Historical
balance values and proposed improvements require a current review; inclusion in
this index does not approve implementation or reverse an accepted exclusion.

| Document | Purpose And Scope |
| --- | --- |
| [Design Index](design/INDEX.md) | Reading order, research/evidence inventory and the concise consolidation/move record. |
| [Factory Design Analysis](design/FACTORY_DESIGN_ANALYSIS.md) | Progression constraints, dated factory/worldgen findings and research applications. |
| [Recipe Realism Audit](design/RECIPE_REALISM_AUDIT.md) | Dated process/quantity review, accepted abstractions, unresolved findings and gas follow-up. |
| [Steel Production Design](design/STEEL_PRODUCTION_DESIGN.md) | Declared native steel routes, first-use constraints and the shared-vessel abstraction. |
| [Reference Studies](design/INDEX.md#reference-studies) | Factorio, Mindustry, No Flesh Within Chest 2, five reference modpacks and retained CWI 1.20.1 factory/realism research. |

## Quests And Story

The active pack has no `config/ftbquests/` content at this review. Story decisions
and writing requirements remain useful; historical quest prose, counts and
parser checks do not establish a working 1.21.1 quest book or ending mechanics.

| Document | Purpose |
| --- | --- |
| [Stargate Story](story/STARGATE_STORY.md) | Accepted story direction, chronology, ambiguity, foreshadowing and unresolved narrative decisions. |
| [Quest Fact Confirmations](story/QUEST_FACT_CONFIRMATIONS.md) | Confirmed facts, author decisions and current source observations, kept separate from historical checks. |
| [Quest Writing Guide](story/QUEST_WRITING_GUIDE.md) | Current writing requirements, chapter voices, protected warnings and editorial checks. |

## Evidence And Historical Records

Read the scope and reviewed-input labels in each guide before relying on evidence.
Source implementation, a built/exported artifact, an installed JAR and successful
runtime acceptance are separate facts. A recorded result is not a new test run;
source presence alone proves neither registration nor in-game behavior.

| Evidence | Interpretation |
| --- | --- |
| [KubeJS API Inventory](audit/KUBEJS_API_INVENTORY.json) | Retained source/binary API audit and coverage map. Later cleanup can omit retired entries; counts and fingerprints are not a complete current or live registry snapshot. |
| [Tag Inventory](audit/TAG_INVENTORY.json) | Retained resolved tag membership and consumer evidence, subject to its original inputs and later scoped cleanup. See the Tag Reference for limits. |
| [Design Evidence Inventory](design/INDEX.md#reference-studies) | Historical factory/native-recipe observations and external-game/pack research. Fingerprints describe the original inputs; external versions were not refreshed by documentation transfer. |
| [Quest Review](story/history/QUEST_REVIEW_1_20_1.md) and [Quest And Story Validation](story/history/QUEST_STORY_VALIDATION.json) | The 504 entry rationales and historical source-book checks; not target quest implementation or gameplay acceptance. |

The 1.20.1 documentation transfer on 27 October 2026 preserved research and
accepted decisions without changing runtime scripts, recipes, assets or
configuration. The former `KUBEJS_ULTIMATE_GUIDE.md` was integrated into the
maintained KubeJS reference; native-recipe and quest evidence filenames were
normalized to uppercase. Retained `_porting` metadata explains source-snapshot
applicability. Keep useful older reasoning even when its implementation is
superseded; follow a guide's archive/replacement record rather than treating a
historical plan as authorization.

General rules remain in the contributor instructions and standards linked above.
These indexes own navigation; the topic guides own feature contracts, accepted
exclusions, current implementation and verification. Documentation is local
development material, separate from runtime content and distributable JARs.

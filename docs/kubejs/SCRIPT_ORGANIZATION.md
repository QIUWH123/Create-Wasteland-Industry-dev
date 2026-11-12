# KubeJS Script Organization

## Purpose And Migration Plan

Organize the active pack's scripts by lifecycle and responsibility while retaining
the same registrations, recipes, loot, tags and interactions. This implements the
author-approved naming and layout proposal; it does not authorize balance changes.

Migration batches:

- [x] Startup data, builders and client presentation.
- [x] Recipe routes and progression acquisition.
- [x] Loot pools, tags and world interactions.
- [x] Shared helpers, development utilities, formatting and documentation.
- [x] Baseline comparisons, installed Rhino compilation and independent review.

## Ownership

| Directory | Responsibility |
| --- | --- |
| `startup_scripts/data/` | Ordered immutable global material, stone, ore, apple, microbe, fluid and variant definitions. |
| `startup_scripts/helpers/` | Startup imports, material lookup bridge and registration helpers. |
| `startup_scripts/blocks/`, `items/`, `fluids/` | Builders, modifications and startup configuration for those registries. |
| `server_scripts/helpers/` | Reload-local shared functions, material lookup bridge and metadata. |
| `server_scripts/recipes/` | Production routes grouped by subject, across processing machines. |
| `server_scripts/progression/` | Acquisition of machines, equipment and components within each stage, plus starting-world behavior. |
| `server_scripts/interactions/` | Runtime entity, player, tool and block behavior. |
| `server_scripts/tags/` | Tag membership, generated assignments and final legacy cleanup. |
| `server_scripts/loot/` | Shared equipment pools and loot modifiers grouped by use. |
| `server_scripts/development/` | Existing debugging interactions and seed logging. |
| `client_scripts/helpers/`, `recipe_viewer/`, `tooltips/` | Client material lookup bridge, recipe-viewer configuration and item tooltips. |

Keep a production route together when its recipes use several machines. Split a
large file at a real responsibility boundary. Retain shared family generators;
do not create helpers that merely forward a recipe-builder call.

## Names And Scope

Use lowercase snake case for script directories and filenames, camelCase for
local variables and functions, UPPER_SNAKE_CASE for named fixed constants, and
`$PascalCase` for imported Java classes. Public names, resource IDs, data keys and
material lookup functions retain their established spelling.

The startup, server and client material lookup bridges are deliberately separate:
each lifecycle has its own script scope. Shared lookup behavior remains in
`global.materialValue`; do not remove a bridge because another lifecycle has one.

Chest loot shares the fixed `DARK_ASH_BIOMES` ID list from its pool definitions.
Each ash alternative constructs its conditional `LootEntry.of('kubejs:dark_ash')`
inline with `.matchBiome(DARK_ASH_BIOMES)` while its `LootJS.modifiers` callback
runs. Keep registry-dependent entry creation inside the callback; do not make
sibling chest callbacks depend on another callback assigning a shared mutable
entry first.

## Order Is Part Of Behavior

The installed KubeJS loader orders scripts by descending integer priority, then
case-insensitive location path. Explicit priorities preserve the old effective
sequence after filenames and directories change. Keep those priority comments
first and exact. Do not renumber them as cosmetic cleanup.

Split files retain the order of the original statements. Separate part files are
appropriate when combining related sections would move registration ahead of an
intervening section. Do not consolidate them by changing tag replacement order,
loot modifier order, generated map order or recipe conflict resolution.

Plain global definitions precede material lookups, lookup-dependent data follows
the lookups, and consumers follow their definitions. Registration callbacks run
in their original sequence. Legacy tag cleanup remains last.

Automatic recipe IDs use the installed schema's unique-ID builder or serialized
recipe data, with collision handling in the recipe event. File moves must preserve
both recipe data and registration order; filenames alone are not recipe IDs.

## Verification

Compare the migrated scripts against the pre-migration snapshot. Check literals,
ordered statements, helper bodies and event registrations as well as syntax.
Compile using the installed Rhino and Java 21. Static and isolated comparisons
do not establish Minecraft registry, rendering or gameplay acceptance; a normal
pack restart and runtime check remain separate.

See [Pack And KubeJS Standards](DEVELOPMENT_STANDARDS.md) for formatting, comments,
recipe value contracts and protected gameplay decisions.

## Migration Record

The approved migration reorganized 90 source scripts into 206 scripts: 41 startup,
162 server and three client. Smaller ordered sections retain their original place
between operations owned by other subjects. This is why some small recipe files
remain separate. Consecutive honey-sugar and yeast recipes share culture feedstocks.

Removed only the following inactive placeholders:

| Original Path | Reason |
| --- | --- |
| `startup_scripts/ShadowDrop.js` | Two empty modification callbacks. |
| `server_scripts/Utils/Constants.js` | Empty file. |
| `server_scripts/Recipes/Mods/AppliedEnergestic.js` | Comment-only placeholder. |
| `server_scripts/Interactions/DeploySerums.js` | Entire implementation was disabled in a comment; the original reference remains in Git history. |

The display-name assignment, three lifecycle lookup bridges, existing electrical
placeholder and registration-exclusion entry point remain. Existing `let`
declarations were retained where changing Rhino binding behavior was unnecessary;
new declarations follow the standard. Private fluid-helper spellings and item
modification variables were normalized with their readers. Public globals and
material APIs retain their names.

Verification compared ordered syntax, resource literals and isolated API traces
against the pre-migration scripts. Four startup fixture profiles matched 1,262
registrations and 25 global keys. Recipe traces matched 8,800 calls with optional
mods present and 8,768 absent. Four loot/tag profiles matched 169 loot modifiers,
4,098 operations and tag membership/replacement traces across two event reloads.
Shared conditional loot-entry identity remained intact. These are mock-equivalence
results, not counts of loaded Minecraft recipes or proof of native serialization.

All 206 scripts compiled with the installed Rhino under Java 21. No game launch
or saved-world validation was performed. Assets, configuration, schematics, native
sources and installed JARs were outside this migration.

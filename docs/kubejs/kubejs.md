# CWI KubeJS API Reference

This is the scripting reference for **CWI on Minecraft 1.21.1 / NeoForge**.
It covers the APIs used by this pack, the installed recipe integrations, and
useful related APIs for continuing development. The original source/binary
audit was **30 October 2026**; later scoped updates are identified below.

Start here, then follow the topic links. Method tables specify the script side,
argument order, data format, and important limitations. The examples illustrate
API usage; they do not authorize new recipes or changes to progression.

## Find An API

| Work | Reference |
| --- | --- |
| Decide where a script belongs, choose a schema, extend a generated family | This document |
| Use `ingot('steel')`, `sheet('copper', 2)` or `molten('silicon', 90)` | [Material Lookups](#material-lookups) |
| Register or modify items, blocks, fluids, food, armor, effects or creative tabs | [Events And Builders](KUBEJS_EVENTS_AND_BUILDERS.md) |
| Handle player, block, entity, server or native events; edit loot; add tooltips | [Events And Builders](KUBEJS_EVENTS_AND_BUILDERS.md) |
| Write vanilla, Create or addon recipes; inspect fields, defaults and constructors | [Recipe API](KUBEJS_RECIPE_API.md) |
| Add a schema for an unsupported serializer | [Recipe Schema Guide](KUBEJS_RECIPE_SCHEMA_GUIDE.md) |
| Use CWI machines, hammers, upgrades, registration blocking or item shadows | [CWI Core API](../core_mods/core/CWI_CORE_API.md) |
| Configure gas movement, exposure and existing mod gases | [Gas Profiles](#gas-profiles) |
| Inspect a tag's membership, effect or consumer | [Tag Reference](TAG_REFERENCE.md) |
| Apply formatting, chemistry rules, exclusions and author decisions | [Development Standards](DEVELOPMENT_STANDARDS.md) |
| Check which source/JAR inputs and calls this reference covers | [API Inventory](../audit/KUBEJS_API_INVENTORY.json) |

## Version And Evidence Contract

The installed binary is the API authority. A source checkout or an older guide
can describe methods that are absent from the installed mod. The inventory
records its audited input paths, SHA-256 fingerprints, embedded schemas, plugin
declarations, event call sites and recipe factory call sites. It is a retained
source/binary snapshot; later cleanup may omit retired integrations and recipe
IDs from that projection. It is not a complete current-runtime dump.

| Component | Original audit version |
| --- | --- |
| KubeJS | 2101.7.2-build.377 |
| Rhino | 2101.2.7-build.85 |
| KubeJS Create | 2101.3.1-build.18 |
| Create | 6.0.10 |
| CWI Core | `cwi-0.1.0-dev+1.21.1.jar`; fingerprint below |
| LootJS | 3.7.0 |
| ProbeJS | 8.0.3 |
| PonderJS | 2.4.0 |
| JEI | 19.64.0.455 |
| Create Metallurgy | 1.0.3 |
| Create Diesel Generators | 1.3.15 |
| Vintage Improvements | 0.0.0.8 |
| Create Addition | 1.6.0 |
| TFMG | 1.3.2a-community |
| Ratatouille | 1.4.0; recipe namespace `ratatouille` |
| Rubberworks | 1.1.4 |
| NeoEcoAE | 21.2.12 |
| FTB Quests / Teams / XMod Compat | 2101.1.37 / 2101.1.11 / 21.1.13 |
| LDLib2 | 2.2.44 |

30 October Core reference baseline SHA-256:

```text
aa68c21b5b16b17596f8de2017a49101779a5e75cf594cf61b5ea61d6c4de825
```

The manual item-application sections were refreshed on 2 November against
`cwi-0.1.0-dev+1.21.1.build.20261102144815.jar`; its fingerprint and the scoped
runtime contract are in [Core API](../core_mods/core/CWI_CORE_API.md#extended-manual-item-application).
This refresh does not turn the older full inventory into a new runtime audit.

The initial gas-profile API review used Core build `20261106140641` (SHA-256
`643b4a98ab3c18e75d4609c99cd2c82b6068cb6f3057f2efd9438256239e6fef`)
and KubeJS `2101.7.2-build.381`. This is a scoped gas API update, not a refresh
of every integration in the original inventory.

The earlier `891d70...` Core fingerprint identifies a previous artifact, not
this 30 October baseline. The reference inspects signatures, schema
resources, bytecode and source usage. It does **not** launch Minecraft or certify every
example in a world. Older runtime results belong to their original inputs.

The original inventory audited **97 JavaScript files** and 75 embedded schema
JSON files. Later cleanup changes those inputs, so the retained projection is
not a current file count. A call behind a mod guard is a source occurrence, not
proof that its callback executes. Schema resources include reusable parents
and optional integrations; their count is not a count of active recipe types.
Java plugins can also register schemas without JSON resources.

The **9 November documentation review** checked the installed KubeJS
`2101.7.2-build.381` and Core `20261108050558` machine schemas against the
current script tree. It corrects native ownership and mixed item/fluid guidance;
it does not re-run the original inventory or establish full-pack runtime success.
Newer gas source changes have their own installation boundary in
[Gas Profiles](#gas-profiles).

## Script Side, Lifecycle And Reload

| Location | Put this here | Apply changes |
| --- | --- | --- |
| `kubejs/startup_scripts/` | Registry definitions, tool tiers, item/block modifications, custom builders and gas profiles | Restart after registry or startup behavior changes |
| `kubejs/server_scripts/` | Recipes, tags, generated datapack data, loot modifiers, server/world/player interactions | `/reload` for datapack work; `/kubejs reload server-scripts` reloads scripts but is not a substitute for rebuilding all data |
| `kubejs/client_scripts/` | Tooltips, viewer entry hiding, client event handlers | `/kubejs reload client-scripts`; `F3+T` refreshes resource assets |
| `kubejs/assets/<namespace>/` | Textures, models, blockstates, translations, existing Ponder assets | Resource reload; restart when generated registry assets also changed |
| `kubejs/data/<namespace>/` | Recipes, tags, loot, registry compatibility JSON and other datapack resources | `/reload`; some registry resources require a restart |
| `kubejs/config/` | Script configuration | Follow the code reading that file |
| `kubejs/exported/` | Command-generated inspection dumps | Development output, not a production data directory |

`/kubejs reload startup-scripts` exists, but cannot safely reconstruct already
registered Minecraft objects. Use a restart for new items, blocks or fluids.
Schema registration belongs to `ServerEvents.recipeSchemaRegistry`; do not move
it to startup merely because older examples did so.

A script **location** controls its lifecycle. A handler's logical Minecraft side
is a separate question: for example, native event bridges can observe different
sides, and client classes must stay out of common startup/server imports.

### Loading Order And Shared State

Priority comments belong on the first line and are parsed as metadata:

```js
// priority: 5
```

Higher-priority scripts load earlier within their script manager; equal priorities
fall back to a case-insensitive path comparison. The organization migration pins
the original effective order explicitly, descending from 10000 within each
manager. Split parts occupy consecutive priorities before the next original
script. Legacy tag cleanup remains last at -10000. These values control script
loading, separately from a machine recipe's `.priority(...)`. Preserve them when
moving files; see [Script Organization](SCRIPT_ORGANIZATION.md) for ownership,
naming and ordering rules.

Top-level variables/functions are shared within their script manager. The
startup and server managers do not share ordinary top-level lexical variables.
Use startup `global` for immutable pack definitions consumed across managers.
Server and client see a read-only top-level global map. Nested objects are not
recursively frozen; treat shared definitions as immutable and keep server state
out of `global`.

| State lifetime | Storage |
| --- | --- |
| Immutable shared definitions | Startup `global.stoneTypes`, `global.materialTypes`, etc. |
| Reload-local tracking, queues and caches | Server `let`, arrays, maps and helper functions |
| Saved world state | `event.server.persistentData` |
| Saved player state | `event.player.persistentData` |
| Saved block-entity state | The actual block entity's `persistentData`, when it exists |

For example, `helpers/tick_counter.js` defines a server variable that wraps
modulo 1000. It is not a durable world clock. `progression/starting_world.js` persists its world and
player flags; a reload does not reset those flags. An ordinary block without a
block entity has no block-entity storage to write.

## Installed Integrations And Coverage

A mod can be used through its item IDs and vanilla data formats without having
a special KubeJS plugin. Conversely, finding a plugin in a JAR does not mean
its optional dependency is installed or a production script uses its API.

| Integration | Practical surface and where it is documented |
| --- | --- |
| KubeJS / NeoForge / Minecraft | Events, builders, wrappers, components, tags, generated data and vanilla recipes; [events](KUBEJS_EVENTS_AND_BUILDERS.md), [recipes](KUBEJS_RECIPE_API.md) |
| Rhino | Java interop, collections, overloads and callback behavior; [interop](#rhino-and-java-interop) |
| CWI Core | Native recipe schemas, machine/hammer/upgrade/world behavior, gas configuration, shadows and registration prevention; [Core](../core_mods/core/CWI_CORE_API.md) |
| Create + KubeJS Create | Native processing factories, typed chance outputs, sequenced assembly and spout handlers; [recipes](KUBEJS_RECIPE_API.md), [events](KUBEJS_EVENTS_AND_BUILDERS.md) |
| Create Builder JS (`cbjs`) | Generic Create block builders; the pack registers custom cogwheels, casings and gearboxes in [Create Components](../../kubejs/startup_scripts/blocks/create_components.js). Follow the [CBJS guide](../core_mods/CREATE_BUILDER_JS.md) for builder roles and optional drive support. CBJS is an independent addon. |
| Create Metallurgy | Melting, bulk melting, alloying, table/basin casting and specialized output wrappers; [recipes](KUBEJS_RECIPE_API.md) |
| Vintage Improvements | Centrifugation, polishing, hammering, curving, coiling, turning, vibrating and additional installed schemas; [recipes](KUBEJS_RECIPE_API.md) |
| Create Diesel Generators | Hammering/wire cutting, distillation, fermenting, compression molding and plugin events; [recipes](KUBEJS_RECIPE_API.md), [events](KUBEJS_EVENTS_AND_BUILDERS.md) |
| Create Addition | Rolling, charging and liquid burning; [recipes](KUBEJS_RECIPE_API.md) |
| TFMG | Distillation, coking and vat machines, including Core schema/compatibility support; [recipes](KUBEJS_RECIPE_API.md), [Core](../core_mods/core/CWI_CORE_API.md) |
| Ratatouille | Demolding and threshing; [recipes](KUBEJS_RECIPE_API.md) |
| Extended Create item application | Core-backed manual recipes, item costs, empty hands and conditional actions in `recipes/item_application.js`; [recipes](KUBEJS_RECIPE_API.md#extended-item-application), [Core](../core_mods/core/CWI_CORE_API.md#extended-manual-item-application) |
| LootJS | Loot modifiers, independent groups/pools, count/damage/weight/conditions; [events](KUBEJS_EVENTS_AND_BUILDERS.md) |
| JEI / KubeJS recipe viewer | Entry hiding and tooltips; native Core categories; [events](KUBEJS_EVENTS_AND_BUILDERS.md), [Core](../core_mods/core/CWI_CORE_API.md) |
| ShadowDrop | Item shadow behavior through Core's integration; [Core](../core_mods/core/CWI_CORE_API.md) |
| Rubberworks / NeoEcoAE | Installed processing schemas available for future recipes; availability is distinguished from current pack calls; [recipes](KUBEJS_RECIPE_API.md) |
| FTB Quests / Teams | Installed events and quest-progress wrappers; currently no quest scripts; [FTB integration](#ftb-quests-and-teams) |
| ProbeJS | Generate fresh editor definitions and inspect types; [development workflow](#development-workflow) |
| PonderJS | Available but current pack Ponder scripts are unported; [events](KUBEJS_EVENTS_AND_BUILDERS.md) |
| LDLib2 | Installed UI integration; no current script consumes its specialized UI API. Its widget/editor internals are outside this reference's practical scope. |
| AE2, Farmer's Delight, storage mods, Create decoration/power addons and other item providers | Use ordinary recipe IDs, components, tags and data overrides unless a specific documented plugin applies. Importing an AE2 class alone does not establish an active AE2 scripting feature. |
| AllTheLeaks / Architectury integration classes | Compatibility infrastructure; not an additional pack authoring API merely because a class matches the inventory scan. |

Bits 'n' Bobs and Azimuth are absent from the installed pack checked on
10 November. Core supplies `cwi:weathered_metal_girder`,
`cwi:weathered_metal_bracket` and the supporting
`cwi:weathered_metal_girder_encased_shaft`; textures stay in pack assets.
Do not register these blocks again in KubeJS or restore their retired BnB IDs.
See [Weathered Decoration](../core_mods/core/WEATHERED_DECORATION.md) for the
native contract. Registering replacement blocks does not migrate old saved IDs.

FluidJS, KubeJS Additions, MBD2 and the old `JEIAddedEvents` bridge are absent.
Do not copy their 1.20.1 APIs into new scripts. Old `ForgeEvents` examples are
commented historical code. Guarded recipe branches for Ad Astra and other
absent mods do not install those mods or their API.

The reference excludes optional Dank Storage/Extended Crafting schemas without
installed targets, unused GUI widget internals, arbitrary rendering internals,
and disabled historical machine implementations. The inventory retains their
resource/class presence where useful for auditing; presence is not endorsement.

## Values, IDs And Recipe Data

| Value | Use |
| --- | --- |
| `'minecraft:iron_ingot'` | Item ID where the receiving API accepts a string |
| `'3x minecraft:iron_ingot'` | KubeJS counted-stack shorthand where supported |
| `'#c:ingots/iron'` | Item ingredient tag; omit `#` when assigning a tag itself |
| `Item('minecraft:flint').withChance(0.25)` | Chance item entry in a supported recipe field; ordinary items use strings |
| `Item('minecraft:glass').withWeight(0.76)` | Weighted final result in supported sequenced assembly |
| `Item.of('minecraft:iron_ingot', 3)` | Native stack for components, native methods or unsupported recipe contracts |
| `Ingredient.of('#c:ingots/iron')` | Explicit item ingredient, especially for ambiguous tags in mixed item/fluid fields; not an output stack |
| `'250x minecraft:water'` | Preferred ordinary fluid entry where the receiving schema accepts it; amount in mB |
| `'250x #cwi:water'` | Fluid-tag input where the receiving schema accepts it; never an output |
| `Fluid('250x minecraft:water').withChance(0.25)` | Fluid descriptor with chance in a supported Core field |
| `Fluid('250x #cwi:water')` | Explicit fluid identity when a supported mixed field requires it |
| `Fluid.of('minecraft:water', 250)` | Native concrete fluid stack for stack operations or an actual stack-only contract; tags are unsupported |
| `Fluid.sizedIngredientOf('#cwi:water', 250)` | Native sized fluid ingredient when the receiver requires its type; not a concrete fluid output |
| `{ item: 'minecraft:iron_ingot' }` | Common item ingredient JSON |
| `{ id: 'minecraft:iron_ingot', count: 3 }` | Common 1.21.1 item stack JSON; wrappers vary by serializer |
| `CreateItem.of(Item.of('minecraft:flint'), 0.25)` | Native Create chance output for schemas outside callable support; chance is a 0–1 fraction |

### Callable Recipe Values

The Core update inspected on 1 November 2026 includes callable `Item(...)` and
`Fluid(...)` recipe descriptors (JAR SHA-256
`2cca0b832f6552e8473bd9e15c3674c2e65bf6b15140d46b8e1353ac6b27a792`).
This is newer than the inventory snapshot above. These values describe recipe
entries; `.of()` still returns native stacks for inventory, components and Java calls.

Prefer ordinary item IDs/count strings and fluid amount strings wherever the
receiver accepts them. Use `Item(...)` or `Fluid(...)` when entry metadata is
needed, such as chance, assembly weight or Core per-tick timing, or when a
mixed field needs explicit item/fluid identity. Use `Ingredient.of(...)` to
disambiguate item tags in mixed Create fields.

```js
'4x kubejs:flotation_reagent'
Ingredient.of('#minecraft:planks')
Item('minecraft:flint').withChance(0.25)
'250x kubejs:creosote'
'1000x #cwi:water'
Item('minecraft:glass').withWeight(0.76)
```

The installed Core extends the first release's adapter coverage to additional
Create and addon processing families. Use the checked
[Callable Adapter Coverage](KUBEJS_RECIPE_API.md#callable-adapter-coverage)
table rather than assuming either universal support or the original short list.
Descriptors belong in supported entry fields, not arbitrary JSON objects or
`event.custom(...)`. Tags are inputs only. Assembly final results use
`.withWeight(...)`; ordinary chance outputs use `.withChance(...)`.
Timing, catalysts, tools and fluid-result chances depend on the native receiver;
Create action recipes, for example, require deterministic fluid results.
Unsupported combinations fail rather than being ignored.

Do not replace ordinary strings with descriptors just because a schema supports
them. The callable adapter list does not restrict native raw-string support:
other schemas can also accept fluid amount strings through their native
components. Native `.of()` APIs remain necessary for actual stack operations
and stack-only contracts; do not add `.toStack()` merely to route those calls
through a callable factory. The API inventory retains native-value examples
for their respective contracts.

Inspect the **effective schema after Core's registration**, not only the
upstream JSON. Core replaces mixed IO components for supported native processing
families, including Create mixing and TFMG vat recipes. Their ordinary strings
take item priority: use `Fluid(...)` or a native typed fluid for fluid entries,
including around `molten(...)` strings. Older raw-fluid examples and successful
historical comparisons do not establish equivalence under this newer component.

Core machines use `(results, ingredients)` or `.results(...)` /
`.ingredients(...)`; the former separate item/fluid setters are removed.
Both blast-furnace and mixing-vessel results accept items and fluids, so their
fluid results need that same explicit identity. See the
[current machine schemas](../core_mods/core/CWI_CORE_API.md#native-machine-recipes)
and [native processing coverage](KUBEJS_RECIPE_API.md#callable-adapter-coverage).
Always include the amount; a native bare fluid ID can default to 1000 mB.

Unpatched addon fields using `cwi:create_fluid_ingredient`, such as Diesel
Generators fermenting, have a different contract. Keep
`Fluid.sizedIngredientOf('#cwi:water', amount)` for their fluid-tag inputs;
raw amount/tag strings are intercepted as item ingredients there. Verify each
component rather than applying the TFMG/native adapter rules to every addon.

The current [furnace script](../../kubejs/server_scripts/recipes/metallurgy/blast_furnace.js)
still contains raw fluid-result strings from the older contract. This is a
known source/API mismatch to review separately; this documentation pass did
not migrate recipes or test their loading under the installed patch.

Compare native recipe payloads during migration. A bare tag in a mixed Create
field may already represent a fluid tag, and an older output wrapper may clamp
its numeric value. An earlier migration retained six bare geology tags under
the old component's empty 1000 mB fluid-tag interpretation. That historical
comparison does not establish their meaning under today's patched schema or
authorize a gameplay correction. The ash assembly result retains its original
effective weight of 1. Check the actual payload when migrating either case.

Schemas without unique ID keys can fall back to a hash that includes source
location. Adding comment lines before Rubberworks calls changes their generated
IDs even when native payloads match. Compare full ID sets as well as recipe data.

### Serializer Data

There is no universal recipe JSON shape. Create mixed item/fluid arrays,
Create Metallurgy casting results, Core application actions and Core machine IO have
different codecs. Use the exact [recipe contract](KUBEJS_RECIPE_API.md) or the
receiving schema; do not replace every output with an `item` object.

A recipe ID, serializer type, input item and output item are different IDs.
For example, a recipe can have ID `cwi:mixing/soda_powder_from_sodium_carbonate_solution`,
serializer `create:mixing`, and output `kubejs:soda_powder`. Changing one does
not rename the others. Add explicit recipe IDs for new definitions when they
need stable removal/replacement; preserve existing IDs during maintenance.

The ordinary registered-item translation namespace remains `kubejs`, even if
`helpers/mod_metadata.js` changes the displayed mod name to CWI. KubeJS derives an
English title from an ID such as `item_1_abc` → `Item 1 Abc`. Add `en_us` entries
only for intentional special spelling, acronyms or other non-default names.

### Registry Lookups And Mod Guards

| Call used by the pack | Installed contract |
| --- | --- |
| `Platform.isLoaded(modId)` | Test the exact mod ID before using optional registrations or classes. |
| `Platform.getInfo(modId)` | Mod metadata. Changing its displayed `name` does not rename registry IDs or language keys. |
| `Item.exists(id)`, `Fluid.exists(id)` | Test those registries; a loaded namespace alone does not prove an individual ID exists. |
| `Fluid.getType(id)` | Return the native Minecraft fluid, not a fluid stack. Its NeoForge `getFluidType()` is another distinct object. |
| `Block.getBlock(id)` | Return a native block; registry fallback behavior is not an existence test. |
| `Ingredient.of(value).itemIds` | Enumerate matching item IDs after the relevant tags exist; a Java collection is not a JS array. |

Do not use historical `Block.exists`, `Fluid.getFluid` or `Utils.server`
examples as current contracts. Use an actual registry membership check for
blocks, `Fluid.getType` for a native fluid, and the callback's server or level
for world access. The old item-falling and radiation startup handlers have
been removed; their former paths are not templates for new scripts.

## Pack Recipe Helpers

Use the installed `event.recipes.<mod>.<type>` schemas directly. Recipe-only
wrappers and their `AddItem` / `AddFluid` / `createRecipe*` converters have been
removed. Do not recreate a function that only forwards arguments to a schema.
The [Recipe API](KUBEJS_RECIPE_API.md) documents constructor order, fields,
defaults and serializer-specific constraints.

### Recipe Argument Style

```js
ServerEvents.recipes(event => {
    event.recipes.createaddition.rolling(rod('copper'), ingot('copper'))
        .id('cwi:example/copper_rod')

    event.recipes.create.mixing(
        Item('minecraft:flint').withChance(0.25),
        ['2x minecraft:gravel', Fluid('250x #cwi:water')]
    ).processingTime(100)
})
```

These examples illustrate APIs, not approved gameplay additions. Use ordinary
IDs, counted `Nx id` item strings and `Nx fluid` amount strings where the schema
accepts them. In the supported schemas listed under
[Callable Recipe Values](#callable-recipe-values), use `Item(...)` and `Fluid(...)`
only for needed metadata such as `.withChance(...)`, assembly `.withWeight(...)`
or explicit kind identity. Keep `Item.of(...)` for components or native stack
requirements. Outside callable coverage, keep the native output wrapper the
component actually requires, such as `CreateItem.of(...)` for an unchanged
Create processing-output component. Use `Fluid.of(...)` or
`Fluid.sizedIngredientOf(...)` when their native stack/ingredient type is
required. Raw fluid amount strings remain appropriate only where the effective
component accepts them as fluids; patched mixed fields require explicit fluid
identity. A fluid tag is an input choice, not a concrete output. Use
`Ingredient.of('#item:tag')` when an unpatched mixed component would otherwise
interpret that item tag as a fluid ingredient.

Do not compact repeated inputs unless the receiving component expands counted
consumption identically. Preserve output order, assembly steps, explicit
processing settings and existing IDs. For example, the migrated coiling recipes
still specify `.springColor('000000')`, and casting retains its mold-consumption
flag. Generic `event.custom(...)` remains appropriate for unsupported schema
fields or data contracts that cannot be represented by the installed builder.

### Fermentation Variant Generator

`addFermentingRecipes(event, ingredients, results, processingTime,
heatRequirement, types)` remains a pack function in
[the fermentation variant helper](../../kubejs/server_scripts/helpers/fermentation_variants.js). It creates
a recipe for each requested `basin` / `bulk` variant through the installed
Diesel Generators schemas, using ordinary recipe strings, typed fluid-tag
ingredients and native chance outputs. It returns no recipe. Its capacity
calculation excludes registered raw fluid IDs and retains native fluid values,
so mB quantities do not count as item slots.

The generator skips `bulk` variants above nine counted item inputs. This guard
does not reduce quantities or split an oversized recipe. Its mineral and bone
products use the pack's registered `kubejs:lithic_powder` and
`kubejs:bone_fragments` items.

Keep functions that generate a family, enforce a shared constraint or calculate
pack data. Casting/melting loops, fermentation variants, storage/slab pairs and
material lookups perform work beyond a schema constructor.

### Crafting Pairs And Lookup Utilities

| Function | Contract |
| --- | --- |
| `addStoragePair(event, bigItem, smallItem, count)` | Adds two shapeless compression/decompression recipes; `count` small items per big item; returns nothing. |
| `slabPair(event, type, block, slab)` | Three blocks → six slabs; adds stonecutting for `stone`, or Create cutting for `wood`; returns nothing. |
| `getGlobalEntry(mapName, entryId, type, nestedKey?)` | Looks for `entry[type]`, then an optional nested key; returns `null` when missing. |
| `getMaterial(materialId, type)` | Looks up top-level `fluid` or a material form in `items`; missing → `null`. |
| `getStone(stoneId, type)` | Looks up a stone entry or its `items` form; missing → `null`. |
| `random(min, max)` | Floating-point value in `[min, max)` for normal ordered bounds; not an integer selector. |
| `desaturateHex(hex, amount)` | Blends RGB channels toward their average; amount 0 retains the color, 1 is gray; caller supplies sensible bounds. |

```js
const ironSheet = getMaterial('iron', 'sheet')
const slateGravel = getStone('darkslate', 'gravel')
```

Check for `null` before creating a recipe that requires an optional form.
The utility's return does not prove the registry ID exists. Helpers local to
interaction handlers—particle resolvers, pipe toggles, lockpicking state and
loot-table construction—remain implementation details; their source paths and
named functions are indexed in the machine-readable inventory.

### Material Lookups

Use material keys from `global.materialTypes` directly in **startup, server
and client scripts**. No import or per-file destructuring is needed.

```js
ingot('steel')
ingot('steel', 3)
sheet('steel')
powder('copper', 2)
molten('silicon', 90)
```

| Functions | Quantity | Result |
| --- | --- | --- |
| `ingot`, `nugget`, `sheet`, `rod`, `wire`, `spring`, `powder`, `block` | Optional positive integer count, default 1 | ID for one item; `Nx namespace:id` for larger counts |
| `molten(material, amount)` | Required positive integer mB | `Nx namespace:fluid`, including `1x` |

Every lookup reads the existing mapping; it does not construct an ID from a
name or query a registry during registration. Nonstandard mappings work as
defined: gold sheets are `create:golden_sheet`, silicon fluid is
`kubejs:liquid_silicon`, and the diamond entry's `ingot` form is
`minecraft:diamond`. Unknown keys, missing forms and invalid quantities throw
an error identifying the lookup. There are no implicit aliases or tag outputs.

These functions return strings, so the receiving API's normal constraints still
apply. A field that needs a real stack, metadata, a bare ID or an optional form
must receive that value explicitly:

```js
Item(powder('copper', 2)).withChance(0.25)
Fluid(molten('steel', 90)).perTick(true)
Item.of(ingot('steel'))
getMaterial('silicon', 'fluid')
```

Chance and periodic IO are recipe-entry metadata: use these examples only in
fields that support that option. Incubators and native action recipes reject
periodic IO; casting does not acquire it from a material lookup.

Keep nullable `getMaterial` checks and guarded material-family generators when
forms are optional. Existing loops using `material.items` and `material.fluid`
already follow the same map and need no extra wrapper. `getMaterial` is an
existing server utility; startup and client code can read the map directly for
optional forms or unsized fluid IDs.

Implementation: [startup lookup](../../kubejs/startup_scripts/helpers/material_lookup.js)
owns validation and resolution on startup `global`; the startup functions and
thin [server](../../kubejs/server_scripts/helpers/materials.js) and
[client](../../kubejs/client_scripts/helpers/material_lookup.js) entrypoints expose the names in
each script manager. Keep their priority ahead of consumers and avoid local
variables named after a helper when calling it in that scope. Literal mappings
live in [the material data](../../kubejs/startup_scripts/data/materials.js), which
loads before the startup lookups and their consumers. The three script managers
retain separate bridges; their numeric priorities are order pins, not API levels.

Edit `global.materialTypes` and restart to change a mapping. This redirects
migrated consumers; it does not rename saved items or update static datapack
JSON, assets, translation keys or quests. Some registrations follow the map,
while powders, blocks and fluids also have explicit registration lists. Review
those definitions and repair tags when changing material ownership. Recipe IDs,
retired-mod removal targets and distinct source-mod alternatives deliberately
retain their explicit identities.

Check lookup behavior for available forms, quantities and invalid inputs.
Native startup/reload comparisons remain necessary when migrating consumers
or changing the map.

## Extend The Pack's Data Systems

Prefer the existing data map and generator over registering the same family in
a parallel script. Shared data order also affects creative tabs, generated
recipes and IDs. Preserve the spelling of exported keys, including
`global.outPutMaterial` and `global.materialTypes`. Fluid helper functions use
the current camelCase names listed below.

| Definition | Important shape / consumers |
| --- | --- |
| `global.stoneTypes` | `{ id, compressiveStrengthMPa, miningTier, sound, color, items: { block, cobblestone, gravel, powder } }`. Supplies the [stone registry](../../kubejs/startup_scripts/blocks/stones.js), powder and stone recipes, and mining tags. |
| `global.materialTypes` | `{ id, type, formula, mp, stiffness, properties?, fluid?, items: { ingot?, nugget?, sheet?, rod?, wire?, spring?, powder?, block? } }`. Supplies material registrations, metallurgy, upgrades, and formula tooltips. |
| `global.compoundOreTypes` | `{ id, realId, mod, colored, hardness, resistance, sound, requiredTool, process, color?, texture?, itemTexture? }`; ore registration, processing and tags |
| `global.productionMaps` | Per ore: `main`, `sulfur`, `leachable`, `hostRocks: [[stone, chance]]`, `by: [[material, chance]]`; processing decisions and output rolls |
| `global.oreProcessing` | Shared powder counts and separation probabilities; values are pack balance, not an API default |
| `global.outPutMaterial` | Ordered `[materialId, flag]` pairs used by generated refining routes and outputs; inspect each consumer before changing the flag |
| `global.oreTypes` | Existing ore variant/drop/crushed/powder definitions consumed by compatibility processing |
| `global.microbes` | Species name/colors and `variants` with trait, time, count and ordered deploying/filling `steps`; incubator recipes and item families |
| `global.apples` | Material apple definitions and their normal/charged/enchanted food effects; see [foods.js](../../kubejs/startup_scripts/items/foods.js) |
| `global.crystalFamilies` | Quartz/echo `cwi:` IDs, ordered stages, shard products and growth rates; [crystal declarations](../../kubejs/startup_scripts/data/crystals.js) |
| `global.hammers` | Native hammer material stats, tiers and cooldowns; [Core API](../core_mods/core/CWI_CORE_API.md) |
| `global.pipePileDefinitions`, `global.frameMaterials`, `global.variantSettings`, `global.colors` | Generated building shapes, frame material lists and variants; definitions alone do not imply independent mechanics |
| `global.moltenMetals`, `specialFluids`, `thickFluids`, `thinFluids`, `normalFluids`, `chemicalFluids`, `gases` | Ordered fluid-family definitions consumed by [Fluid Registry](../../kubejs/startup_scripts/fluids/registry.js) |
| `global.stoneTextures`, `global.shouldModify`, `global.allTiers` | Texture overrides and existing-block/tool-tag rules; preserve alongside the stone generator |

Shared definitions are split by subject under [startup data](../../kubejs/startup_scripts/data/),
including [materials](../../kubejs/startup_scripts/data/materials.js),
[stones](../../kubejs/startup_scripts/data/stones.js),
[compound ores](../../kubejs/startup_scripts/data/compound_ores.js),
[microbes](../../kubejs/startup_scripts/data/microbes.js) and
[fluids](../../kubejs/startup_scripts/data/fluids.js). Microbe item builders live
separately in [their registry](../../kubejs/startup_scripts/items/microbes.js);
hammer data stays with its registration script.

### Material Properties And Gameplay Stats

Set `properties` on a metal using values from a consistent material condition.
Equipment and casing formulas use `tensileStrengthMPa` and `elongationPercent`.
Metallurgy uses `densityGramsPerCm3` and `liquidusCelsius` for the metals listed
in the timing generator. The other generated recipes use `mp / 5` as their
ingot time. `mp` and `stiffness` also control furnace heat, mold eligibility,
forming routes, and coiling times.

With [material stats](../../kubejs/startup_scripts/helpers/material_stats.js),
tool durability uses relative tensile strength raised to 1.4 and a smaller
elongation factor. Base mining speed adds four points per doubling of strength.
The startup item modifier multiplies mining speeds on pickaxe, axe, and shovel
tool-component rules by 1.10.
Casing hardness and blast resistance use the square root of relative tensile
strength. Elongation also contributes to blast resistance.

Storage blocks use material `stiffness` as a gameplay proxy. With copper as
the reference, hardness is 3 times the fourth root of relative stiffness and
blast resistance is 6 times its square root. Both round to one decimal place
with a 0.1 minimum. Pickaxe blocks require a wooden pickaxe below 40 GPa,
a stone pickaxe from 40 GPa up to iron's stiffness, and an iron pickaxe at
iron's stiffness or above. Rubber and carbon fiber remain hand-harvestable.
The packed raw ore blocks, charcoal, rubber, and carbon fiber use estimated
stiffness in [the material data](../../kubejs/startup_scripts/data/materials.js).
Netherite's native storage block retains its blast protection.

Gold, iron, bronze, steel, stainless steel, and netherite armor use tensile
strength and elongation relative to steel to calculate durability, total
armor points, toughness, and knockback resistance. Iron uses as-rolled ARMCO
sheet and gold uses annealed high-purity gold. For netherite, CWI uses gameplay
estimates of 1,250 MPa and 10% elongation. [Iron study, Table 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC5055204/#T3) ·
[Gold datasheet](https://princeizant.com/metals/high-purity-precious-metals/pure-gold)

Leather, chainmail, and diamond supply set durability and total armor points
directly and retain their native toughness and knockback resistance.
Armor points are apportioned by slot weight and rounded cumulatively so the
pieces sum to the set total. Steel and stainless steel shields share their
material's tool durability. [Tools and armor](../../kubejs/startup_scripts/items/tools_and_armor.js)

Generated metalworking starts at 272 ticks per copper ingot. For melting, scale
by the square root of relative density and the relative temperature rise from
20 °C to liquidus. For casting, use the square root of relative density times
relative temperature rise, with both ratios inside the square root. Apply the
form factor, then round the final time to the nearest 5 ticks (0.25 seconds)
with a 5-tick minimum.
Rods take one third of an ingot's time and blocks take five times that time.
Both table molds use the same time for a given material and shape.

Metal reference grades are C11000 H02 copper, C28000 O60 brass, C90700 M05
bronze, cold-drawn 1045 steel, and 316 stainless steel. Stainless strength and
elongation are approximate readings at 20% cold reduction from Figure 1 of the
316 datasheet. [C11000 mechanical](https://www.makeitfrom.com/material-properties/Half-Hard-H02-C11000-Copper) ·
[C11000 physical](https://alloys.copper.org/alloy/C11000) ·
[C28000](https://alloys.copper.org/alloy/C28000) ·
[C90700](https://alloys.copper.org/alloy/C90700) ·
[1045](https://www.makeitfrom.com/material-properties/Cold-Drawn-1045-Carbon-Steel) ·
[316 mechanical](https://www.clevelandcliffs.com/_assets/_81390fba4c20ea7031feaf585f8f60c5/clevelandcliffs/db/1190/10513/file/CLF_ProductData_316-316LSS_052021.pdf#page=2) ·
[316 physical](https://www.australwright.com.au/technical-data/alloys/stainless-steel/stainless-steel-grade-316/)

Read the input ratio in an alloy recipe directly from its material units.
Use powder counts for solid inputs and mB for molten inputs, regardless of
differences in mass or density. Equal copper and tin powder counts correspond
to `CuSn` in CWI. Three copper powders per tin powder correspond to `Cu₃Sn`.

CWI follows Create's use of brass as a relatively soft, formable material.
The soft-annealed C28000 O60 reference reflects that role.

### Stones And Textures

For a new stone family, extend `global.stoneTypes`, add the required texture
assets, and let the existing loops create KubeJS-owned forms. Existing
`minecraft:` raw/cobbled/gravel IDs are modified rather than registered twice.
Powders are registered separately by
[Material Items](../../kubejs/startup_scripts/items/materials.js).
The raw stone texture directory is `assets/kubejs/textures/block/stones/`.
Raw hardness is 4.3 times the square root of compressive
strength relative to CWI's granite reference. Cobblestone and gravel use 0.7
and 0.2 of raw hardness. Blast resistance is 1.2 times the hardness of each
form. Enter `miningTier` separately to place the stone in progression.
Published strength bands inform the representative inputs for intact rock.
Stone, deepslate, diorite, andesite, conglomerate, and darkslate use estimates
calibrated to reproduce their previous in-game hardness.
[Hoek, Rock Mass Properties, Table 3](https://www.rocscience.com/assets/resources/learning/hoek/Practical-Rock-Engineering-Chapter-11-Rock-Mass-Properties.pdf)

| Replaced source texture family | Current raw stone |
| --- | --- |
| Darker Depths aridrock | `kubejs:quartzite` |
| Darker Depths grimestone | `kubejs:phyllite` |
| Darker Depths duskrock | `kubejs:conglomerate` |
| Darker Depths darkslate | `kubejs:darkslate` |

Do not import those mods' decorative/wood/plant families just to obtain these
four stones. Existing quartzite deepslate, mossy/crystalized phyllite and
acidified darkslate are separate pack blocks with existing consumers.
A texture namespace is a resource lookup, not proof that the named mod or
worldgen exists; some retained stone assets refer to `tfc:` resources.

### Quartz And Echo Crystal Families

Pack [family data](../../kubejs/startup_scripts/data/crystals.js) and
[registrations](../../kubejs/startup_scripts/blocks/crystals.js) own eleven
canonical `cwi:` blocks and their items. Each family contains a budding source,
small/medium/large buds and a mature `quartz_crystal` or `echo_crystal`.
Only quartz has a solid crystal block; echo formations use vanilla sculk.
Core supplies the unprefixed `budding` and `crystal_cluster`
builder types; definitions remain outside CBJS.

The eleven crystal-family textures live directly under
`kubejs/assets/kubejs/textures/block/`. Their references use `kubejs:block/...`
even though the block IDs use `cwi:`. No Geode Plus code or artwork is reused.
Keep the authored budding-echo animation and its metadata when changing other
family assets.

The pack's `assets/cwi/models/block/infected_budding_amethyst.json` and
`infected_budding_quartz.json` overrides combine the ordinary budding model with
the shared `assets/kubejs/models/block/crystal_infected_overlay.json` model.
Core's `cwi:model_layers` loader renders the base first and the infection second;
native item models inherit the same layers. The shared cutout overlay uses
`crystal_infected_overlay.png` with its existing five-frame animation,
interpolation and emissive metadata. The base retains ordinary lighting.
Core build `20261116060644` or later supplies this loader; restart after installing
it, then resource reload applies later model/texture changes. These native blocks
are not re-registered, and no separate complete infected PNGs are needed.
Offline checks confirm native parsing, parent resolution, generated quartz base
and shared sprite loading. Full baking stopped at missing client render-type
initialization in the standalone harness; block/item appearance remains unverified
in game. That harness limitation is not evidence of an in-game rendering failure.

Quartz attempts one randomly chosen face with probability `0.2` per source
random tick; echo uses `1 / 15`. These are attempts, not guaranteed advances or
wall-clock growth periods. Native stage defaults supply six-direction placement,
support checks, waterlogging, collision shapes and light levels 1/2/4/5. Both
sources permit growth into suitable water. Optional growth sounds, particles and
effects are unset; the former echo Darkness pulses are not reproduced.

Core's default cluster loot supplies Silk Touch collection, four shard products
with a maximum-harvest tool plus native Fortune scaling, or two without that
tool. [Pack loot rules](../../kubejs/server_scripts/loot/crystals.js) replace only
the amethyst product with vanilla quartz or echo shards, preserving the rolled
count and explosion behavior. Budding sources do not drop themselves. Solids
require the family's configured stone/iron harvest tier. Small/medium/large buds
retain Silk Touch-only collection.

Crystal blocks and items use only `cwi:`. The former `cwi_worldgen:` crystal
registrations, translation overrides and recipe-viewer compatibility script
have been removed at the author's request. Old saved blocks/items using those
IDs are not migrated or retained. The echo solid block is also absent.
Worldgen's own feature/structure serializer IDs keep their native namespace;
they are separate from the pack's crystal block IDs.

Existing quartz crafting, polishing, Crystallum infection and spout-catalysis
routes now use the canonical family, retaining their prior quantities and
settings. Core alone registers `cwi:infected_budding_quartz` and targets the new
canonical quartz stages. Powder-to-vanilla-quartz fermentation remains separate.
No echo infection/catalysis recipe or natural quartz placement is introduced.
Worldgen owns the independently implemented geodes/spires and uses canonical IDs
for new placements. Restart after registration changes; ordinary server reloads
only rebuild the recipe/loot portions. Isolated script/native checks are distinct
from saved-world and visual acceptance.

### Fluid Family Helpers

[Fluid registration helpers](../../kubejs/startup_scripts/helpers/fluid_registration.js)
create registrations; they **do not return a builder**. Their ordered
[definition arrays](../../kubejs/startup_scripts/data/fluids.js) are consumed by
[the fluid registry](../../kubejs/startup_scripts/fluids/registry.js).
Use the existing definition arrays for an ordinary new fluid. Use raw builders
only when the family helper cannot represent the intended properties.

| Function | Definition / tag |
| --- | --- |
| `registerMoltenMetal(event, name, color)` | Metal textures, fireproof bucket art, `cwi:moltens` |
| `registerHeavyFluid(event, name, color)` | Heavy texture family, `cwi:heavy_fluids` |
| `registerChemicalFluid(event, name, color)` | Chemical texture family, `cwi:chemical_fluids` |
| `registerNormalFluid(event, name, color)` | Normal texture family, `cwi:normal_fluids` |
| `registerThickFluid(event, name, color)` | `kubejs:thick` builder, `cwi:thick_fluids` |
| `registerThinFluid(event, name, color)` | `kubejs:thin` builder, `cwi:thin_fluids` |
| `registerSpecialFluid(event, name, overrides)` | Explicit `still`/`flowing`, optional `tags` and `textureJson`, `cwi:special_fluids` |
| `registerGas(event, name, color)` | Existing fluid/container art and tags; Core `.gas(...)` supplies atmospheric behavior and prevents world placement |
| `registerFluids(event, name, color, type, overrides?)` | Dispatches `molten`, `heavy`, `chemical`, `normal`, `thick`, `thin`, `special` or `gas`; an unknown type creates nothing |

Family helpers add the appropriate bucket/container tags as written. An extra
fluid tag in a special definition is not automatically an item tag on its
bucket. Heavy/chemical/normal are primarily family conventions; their names
alone do not impose additional density or gameplay effects.

Use `kubejs:air` and `kubejs:bio_gas` for pack recipes and selected common tags.
The former native fluids and buckets remain registered by their mods and are
hidden from the recipe viewer. The old biogas bucket-emptying and native air
bucket-filling recipes are removed;
no conversion recipe or saved-fluid migration is supplied. TFMG's intake still
outputs `tfmg:air` in Java. Core must change that output before the intake can
supply the new air-consuming recipes; tag changes do not redirect it.

Preserve `tfmg:liquid_asphalt`, `tfmg:liquid_concrete`, and the selected
crude/heavy oil IDs. Liquid silicon uses special art and participates in molten
handling; molten slag also belongs there. Do not recreate the removed KubeJS
asphalt/concrete duplicates, molten plastic, furnace gas or hot air.

### Gas Profiles

[Gas Profiles](../../kubejs/startup_scripts/fluids/gas_profiles.js) loads before
fluid registration with its explicit order pin. Its startup-local definitions
configure all 36 entries of `global.gases` through `registerGas`, including
`kubejs:air` and `kubejs:bio_gas`. All use the fluid-builder `.gas(...)` path;
the pack no longer registers a `CwiEvents.gases` handler or detects a separate
scripted-gas API flag. The installed Core gas API is required. Restart to change
these definitions.

Core owns cloud transport, saving, pipe emissions, rule evaluation and protection. Startup scripts own all gas profiles and chemical rules. No
JavaScript tick handler is needed. Buckets and tank/recipe identities remain;
configured gases cannot be placed as world liquids. The existing
`cwi:gasses` fluid tag still feeds Core's `cwi:gases` machine filter. Air and
biogas now receive the same family tags through `registerGas`; a profile alone
does not add machine tags. The selected `c:air` and `c:bio_gas` memberships use
the new KubeJS source/flowing forms.

| Profile group | Pack behavior |
| --- | --- |
| Chlorine, ammonia, hydrogen sulfide, carbon dioxide | Existing scripted damage/eye/dose rules are retained; CO2 keeps its symptoms/damage alongside shared oxygen. Only H2S's optional legacy dose/ownership fields remain as migration data. |
| Inert gases, simple hydrocarbons and unspecified refinery/biogas mixtures | Weakness from 0.75, slowness from 1, damage above 1.5; ordinary filtration cannot prevent this oxygen-displacement abstraction. |
| Nitrogen dioxide, sulfur dioxide | Eye irritation from 0.1; respiratory damage above 0.05/0.1 respectively; native gas/eye protection applies. |
| Benzene, toluene, xylene, butadiene | Acute weakness, nausea and eye irritation; severe exposure damages. These do not simulate chronic disease. |
| Nitrous oxide | High-concentration displacement plus nausea from 0.5; ordinary filtration does not protect. |
| Syngas | Unfiltered inhalation; stable `carbon_monoxide_dose` accumulates weakness and a separate dose rule accumulates nausea, alongside immediate nausea and severe-exposure damage. Its precise CO/H2 ratio remains unspecified. |
| Steam, oxygen, air | No added damage or status effects. Steam rises and clears quickly; temperature/scalding and oxygen-enhanced combustion are not simulated. Air has no particles. |

Concentration is Core's balancing unit (1000 mB per free block volume), not an
atmospheric volume fraction or a real safety limit. Pure-gas movement uses
bounded density contrast against dry air from molar mass. Mixtures use declared
estimates or neutral fallbacks; cracked naphtha uses a conservative sinking
bias. These settings do not define complete mixture compositions. Half-life
removes cloud quantity even in sealed spaces and
represents gameplay clearing, not chemical decay. Visible gases use base
opacity 0.2 by default; nitrogen dioxide uses 0.25 and chlorine 0.28. The
particle shader discards fragments below alpha 0.1, so base opacity needs
headroom for random variation, fading and sprite transparency. Air remains
intentionally invisible. Fluid tints remain product identification colors.

Updated Core shares oxygen availability across all gases. `.oxygenFraction(1)` marks oxygen, `.oxygenFraction(0.2095)` marks air, and the default is zero. Toxin filtration cannot provide oxygen. The helper omits redundant scripted suffocation rules on that build; anesthetic/toxin rules remain independent. Ignition, oxygen consumption, explosions, reactions and corrosion remain unimplemented.

Core exposes `CwiEvents.gases` and `event.alias(oldId, configuredFluidId)` for
optional existing-fluid profiles and cloud aliases. The pack no longer uses
that handler or declares aliases. Old `cwi:` chemical cloud IDs and native gas
IDs formerly covered by aliases no longer resolve to configured profiles.
H2S dose rules retain `legacyKey`/`legacyOwnerKey` to import saved amount and
ownership once; that does not migrate cloud IDs or stored fluid stacks. All
protection stays on routes. See [Gas Pollution](../core_mods/core/GAS_POLLUTION.md)
for exact API and save limitations.

The existing `oxygenFraction` capability check still retains older shared-oxygen
behavior where needed; it does not bypass gas registration. Restart after these
registration changes. Historical gas test results do not validate the new IDs,
the pending air-intake change, graphical acceptance or FPS/TPS.

### Other Registration Helpers

[Armor registration](../../kubejs/startup_scripts/items/tools_and_armor.js) builds
a Java enum-keyed defense map from the material and slot formulas. Its repair
ingredient uses a `cwi:` material ingot tag for KubeJS ingots. Tool tiers use the
installed incorrect-blocks-for-drops tag API.
[Events And Builders](KUBEJS_EVENTS_AND_BUILDERS.md)

`setModel(builder, parent, textures)` configures an ore model. The shape
helpers inside [Special Shapes](../../kubejs/startup_scripts/blocks/special_shapes.js)
are local to that registration callback.
`getItemsFromTags(tags)` enumerates ingredient item IDs for creative content;
tag availability depends on lifecycle, so do not generalize that lookup to an
early startup decision about future server tags.

`registerCatalysts(material, hardness, resistance)` is local to
[Fan Catalyst Blocks](../../kubejs/startup_scripts/blocks/fan_catalysts.js).
It creates the frame and six processing catalyst families with models/tags;
extend its material calls rather than invoking it from another script scope.

### Native World Behavior

[World Rule Definitions](../../kubejs/server_scripts/recipes/world_rules/)
defines reloadable Core recipes for item impacts, lockpicking, block spouting,
budding catalysis and drying. Core executes those
rules. Extend the recipe data rather than restoring the old startup spout,
item-tick or random-tick handlers.

Core reads the hot-item and lead exposure tags directly. The pack assigns
molten and acid fluid hazards during startup through
`FluidEvents.modification`. See
[Fluid Hazards](../../kubejs/startup_scripts/fluids/hazards.js) and
[Applying Core Hazards](../core_mods/core/CWI_CORE_API.md#applying-core-hazards).

`cwi:block_spouting` selects an output block; `cwi:budding_catalysis` uses
ordered growth stages, a chance and an attempt count. Simulated spout operations
do not consume fluid, roll RNG or change the world. The native categories show
these operations; a budding stage list is not a set of simultaneous outputs.
Infected budding's native random ticks are separate from catalyst recipes.
[Drying Blocks](../../kubejs/startup_scripts/blocks/random_ticks.js) now
registers drying blocks through `'cwi:drying'`; it supplies neither
`growthHandler` nor `changeHandler`. See [World Rule Recipes](../core_mods/core/CWI_CORE_API.md#world-rule-recipes)
for constructors and settings.

## FTB Quests And Teams

These APIs are **installed extension points**, not current quest implementation.
The target has no `config/ftbquests` tree and no current `FTBQuestsEvents` or
`FTBTeamsEvents` handlers. XMod Compat supplies the following integrations when
its corresponding mod is loaded; absent FTB Chunks/Filter System integrations
are outside this reference.

### Quest Events

| Call | Side / target | Payload and purpose |
| --- | --- | --- |
| `FTBQuestsEvents.customTask(code, event => {})` | Server; custom task code string | `task`; setters `setCheck(callback)`, `setCheckTimer(int)`, `setEnableButton(boolean)`, `setMaxProgress(long)` |
| `FTBQuestsEvents.customReward(code, event => {})` | Server; custom reward code string | Reward recipient via `getEntity()`, `reward`, `notify` |
| `FTBQuestsEvents.completed(target, event => {})` | Server; uppercase 16-digit object hex ID or `#quest_tag` | `object`, `data`, `notifiedPlayers`, `onlineMembers`, and nullable `player` |
| `FTBQuestsEvents.started(target, event => {})` | Server; same target forms as completion | Same team/object wrapper pattern as completion |
| `FTBQuestsEvents.customFilterItem(event => {})` | Client | Specialized quest item filter setup; no current caller |

Custom task/reward targets are configured code strings. Completion/start
dispatches first to the object's `toString()` value, its uppercase 16-digit
hex code, then separately to `#<tag>` for each quest-object tag. These are quest
tags from quest configuration, not Minecraft item tags. Copy the real object
code or authored tag; do not use a recipe ID or JavaScript numeric ID. Registering
both a matching ID handler and a matching tag handler can handle the same
transition twice.

`setCheck` expects a callback `(data, serverPlayer) => { ... }`, matching
`CustomTask.Check`; it is not a boolean predicate callback. Configure the task's
progress through its data contract. Only custom task/reward registrations have
a result-capable handler in this integration; completion notification is not
a cancellable rollback of the completed quest.

### Quest Progress Wrappers

`FTBQuests` is the plugin's wrapper binding. Its useful entry points are:

| Method | Return / use |
| --- | --- |
| `getFile(level)` | Quest file for the level's logical side |
| `getData(player)` | Native quest `TeamData` for a player |
| `getData(level, playerUuid)` | Native team data resolved through FTB Teams |
| `getObject(level, objectId)` | Native object resolved by the quest file |
| `getServerDataFromPlayer(player)` | Script-facing progress wrapper, or `null` on failed attachment lookup |
| `getServerDataFromSource(commandSource)` | Script-facing wrapper for a player command source, or `null` |

A script-facing progress wrapper supports `addProgress(objectId, long)`,
`changeProgress(objectId, callback)`, `reset(objectId)`, `complete(objectId)`,
`isCompleted(objectId)`, `isStarted(objectId)`, `canStartQuest(objectId)`,
`getRelativeProgress(objectId)`, `getTaskProgress(objectId)`, `getLocked()`,
`setLocked(boolean)` and `getOnlineMembers()`. `addProgress` returns a boolean;
`getTaskProgress` returns a long. The wrapper represents **team quest progress**,
even when it was obtained from one player. Use actual quest-file IDs, preserving
hex strings instead of losing precision by converting them to JavaScript numbers.

For a future server handler with a real `player` and quest ID:

```js
function hasCompletedQuest(player, questId) {
    const progress = FTBQuests.getServerDataFromPlayer(player)
    return progress !== null && progress.isCompleted(questId)
}
```

This helper illustrates a read; it does not create a quest or award progress.
The plugin also attaches its data under the player's `ftbquests` attachment;
prefer the documented wrapper entry points over assuming attachment internals.

### Team Events

`FTBTeamsEvents.playerJoinedParty(event => {})` and
`FTBTeamsEvents.playerLeftParty(event => {})` are server events. The payload
has the player through `getEntity()`, `currentTeam` and `prevTeam`. Team wrappers
expose `id` (UUID), `name`, and `isPartyTeam()`. Inspect nullable previous/current
teams before use; do not treat every party transition as a new solo player.

Sources inspected: XMod Compat's `FTBQuestsKubeJSPlugin`,
`FTBQuestsKubeJSEvents`, `FTBQuestsKubeJSWrapper`,
`FTBQuestsKubeJSTeamData`, `CustomTaskKubeEvent`, `CustomRewardKubeEvent`,
`QuestObjectCompletedKubeEvent`, `FTBTeamsKubeJSEvents` and `PlayerTeamKubeEvent`.

## Rhino And Java Interop

Use `Java.loadClass('fully.qualified.Class')` when a native API is necessary.
The inventory lists every uncommented Java import. Prefer KubeJS wrappers for
ordinary items, ingredients, fluids and world access; a Java import is not a
reason to bypass supported events or duplicate Core behavior.

| Interop issue | Current rule |
| --- | --- |
| Java bean properties | A getter can surface as `object.property`; do not assume `object.property()` is callable. Inspect the actual wrapper, especially Create/Ponder APIs. |
| Java collections | A Java Set/Map is not a JS array/object. Use its iterator/collection methods or convert deliberately; array `.concat` is not Java collection concatenation. |
| Java maps with enum keys | Use a Java map, such as armor registration's `HashMap<ArmorItem.Type, Integer>`. |
| Overloaded methods | Use the installed parameter types. An item ingredient, item stack, fluid ingredient and fluid stack are different values. |
| Nullable Java values | Check registry lookups and optional wrappers before dereferencing. |
| Repeated callback locals | Installed Rhino has thrown `redeclaration of var` in specific repeated-loop callbacks; those verified sites use `let`. Do not mechanically change every `const`. |
| Mutable startup `global` | Define shared data in startup; server/client receive a read-only top-level map. Treat nested definitions as immutable. |
| Classloader side | Keep client-only classes in client code. A dedicated-server load cannot validate client rendering or audio. |
| Import-only code | AE2 storage/upgrade classes and `BrewingRecipeRegistry` are imported but currently unused by active production logic. Do not document those imports as an implemented feature. |

World writes, particles and sounds must use the correct level/dimension. A
server command without an explicit execution dimension can act in the wrong
world. Core's native spouting/catalysis runs in the target level. Use the
native recipe API for those operations rather than recreating command-based
growth callbacks.

Important current native classes include `ResourceLocation`, `BlockPos`,
`Direction`, `BuiltInRegistries`, `DataComponents` and particles/sounds.
The event/builders chapter also documents NeoForge event bridges as extension
points; this does not imply a current scripted portal-cancellation handler.
Do not copy `net.minecraftforge` imports into this NeoForge target.

## Development Workflow

1. Find the current pack caller and its schema or generator. Check recipe-removal lists and
   progression before extending it.
2. Consult the relevant page above. If the mod changed, compare its installed
   fingerprint and inspect the new schema/classes before reusing an old call.
3. Generate fresh ProbeJS 8.0.3 definitions from `/probejs` after mod changes.
   Use its actual dump interface and generated location; old 1.20.1 definitions
   are not target types. Connect the editor to those definitions once generated.
4. Make a narrow change preserving original values, priorities and event order.
5. Run `git diff --check`, JavaScript parsing and schema/JSON checks. Compile
   with the installed Rhino as well as Node where a harness is available.
6. When a launch or runtime check is authorized, apply the correct reload/restart
   and inspect fresh KubeJS logs. Exercise the actual callback, recipe or machine
   before reporting runtime success. Documentation-only work needs static checks;
   it does not require launching the game.

Use a verified **Java 21** runtime for Minecraft and runtime harnesses. A newer
JDK's `javap` can inspect class signatures, but that does not prove the pack runs
on that newer Java version. Avoid recording personal runtime paths in docs.

Useful KubeJS commands include `/kubejs hand`, its held/fluid inspection
commands, and `/kubejs recipe-schema-json <type>`. Check the installed command
tree or ProbeJS when the exact command changed. Dumps are development artifacts;
a dump succeeding is weaker evidence than actual crafting or machine operation.

### Validation Levels

| Evidence | Establishes | Does not establish |
| --- | --- | --- |
| Static script inventory | Call sites, helpers, priority and literal references | Guarded branch execution or generated counts |
| Schema JSON / `javap` | Installed keys, defaults, overloads and implementation conditions | Successful live callback behavior |
| Node / installed Rhino parsing | Syntax accepted by that engine | Registry existence, Java overload selection or recipes loading |
| Fresh startup and resource reload | Registrations/recipes/callback setup under that input set | GUI rendering or production-line throughput |
| Native callback/recipe tests | The tested behavior and boundary cases | Every untested interaction |
| Client/world acceptance | Rendering, controls, machine operation and observed gameplay | Unrelated systems |

### Recipe Migration Verification

The schema migration compared **11,645 encodable native recipes** before and
after on both initial load and resource reload using isolated copies of the
installed JARs. Recipe payloads, ID sets and payloads within each generated ID
family matched. The comparison included counted inputs, nested assembly steps,
fluid amounts, chances, time, heat, mold flags and coiling color.

Generated numeric ID suffixes already permuted across baseline loads/reloads;
this migration preserves the generated name families without claiming stable
suffix-to-recipe assignments. Five fuel recipes explicitly retain their former
hash IDs. The historical comparison excluded a recipe that could not be
encoded by its then-current codec. This is recipe-data and load/reload
verification, not a machine or client playtest.

The later raw-string cleanup removed 528 unnecessary item/fluid wrappers from
20 server scripts. Its isolated comparison preserved all **11,727 encodable
recipes**, the exact recipe ID sets and native payload multisets between
baseline startup/reload and two reloads with the simplified scripts. All 50
Core machine recipes matched exactly.
At that historical baseline, two recipes could not be encoded. Existing
missing-vanadium errors remained unchanged; no new script errors appeared. Native fluid-tag ingredients
remain at 12 addon call sites, and the storage-pair helper retains eager native
stack validation so missing registrations do not change callback behavior.

### Common Failure Lookups

| Symptom | Inspect first |
| --- | --- |
| Wrong `item` / `id` error | Output stack codec and wrapper nesting in [Recipe API](KUBEJS_RECIPE_API.md) |
| Fluid tag cannot become output | Sized ingredient versus concrete fluid stack |
| `... is not a function` | Actual bean property/method and installed class signature |
| `redeclaration of var` | Repeated-loop/callback local bindings; reproduce the callback with Rhino |
| Ingredient count rejected | Schema entry limits versus physical machine slots; counted inputs versus repeated entries |
| Every item gets a tooltip | A tag ingredient resolved before tags loaded; use a dynamic tooltip with the right lifecycle |
| Legacy tag reappears | Mod/datapack tag loading and [Legacy Tag Cleanup](../../kubejs/server_scripts/tags/legacy_tags.js) deferred cleanup |
| No drops / changed loot odds | LootJS group/pool isolation, conditions, weights, set-count versus count clamping |
| Recipe in scripts but absent in JEI | Registry IDs, guard/removal order, native serializer, category support and recipe manager |
| GUI/inventory item shadow renders differently | Core shadow hooks/configuration; these apply in GUI display context |
| Particles or growth occur in another dimension | Command execution context versus direct level access |

## Boundaries For Future Work

CWI Core owns supported machines, charged hammers and upgrades. Do not restore
parallel MBD2 or old release/conversion runtimes. Schemas are data contracts;
adding one does not implement a new machine. Arc-furnace operation and the old
compound-mineral viewer remain outside the current implementation. Native Core
already supplies block-spouting/budding categories. Pack Ponder scripts and the
quest book remain unported; CWI Worldgen and pack-owned structure data now exist
as separate systems. Check the [current design review](../design/FACTORY_DESIGN_ANALYSIS.md#1211-causality-review--8-november-2026)
for their inspected scope. A structure template's presence does not prove its
placement rules or successful generation in a world.

Retain the author's decisions: no new schematics, no revived firebox or removed
blast-furnace diagnostics, no dried-microbe revival, no reverse rubber-to-resin
recipe, no duplicate-material bridge recipes, and no speculative fixes to
accepted chemistry/gameplay simplifications. These are development constraints,
not APIs to work around. The [standards](DEVELOPMENT_STANDARDS.md) hold the
complete rules.

The [Recipe Realism Audit](../design/RECIPE_REALISM_AUDIT.md) and
[schema tutorial notes](KUBEJS_RECIPE_SCHEMA_GUIDE.md) retain prior context.
Their historical signatures, test counts or proposed features do not supersede
the installed API baseline.

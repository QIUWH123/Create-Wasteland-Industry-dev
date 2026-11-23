# CWI Recipe API Reference

This is the practical recipe reference for the installed CWI Minecraft 1.21.1
environment. It covers every recipe family currently authored by the pack,
the installed schemas behind them, and a small set of useful installed
extensions. A recipe type appearing in a removal filter does not mean the
pack creates or intends to use it.

Start with [the main reference](kubejs.md) for lifecycle, typed values and
[pack generators](kubejs.md#pack-recipe-helpers). Read
[CWI Core API](../core_mods/core/CWI_CORE_API.md) for native machine, hammer, fan and equipment
contracts. Use [Recipe Schema Guide](KUBEJS_RECIPE_SCHEMA_GUIDE.md) when adding
support for another serializer; a schema does not implement a machine.

## Navigation

- [Recipe event and common operations](#recipe-event-and-common-operations)
- [Values, counts and JSON](#values-counts-and-json)
- [Callable adapter coverage](#callable-adapter-coverage)
- [Vanilla crafting and cooking](#vanilla-crafting-and-cooking)
- [Create](#create)
- [Create Metallurgy](#create-metallurgy)
- [Vintage Improvements](#vintage-improvements)
- [Core addon compatibility schemas](#core-addon-compatibility-schemas)
- [Extended Item Application](#extended-item-application)
- [Available installed extensions](#available-installed-extensions)
- [Coverage and verification](#coverage-and-verification)

## Recipe Event And Common Operations

Register recipes inside `ServerEvents.recipes` in `kubejs/server_scripts/`.
`/reload` reloads server resources and recipes. New item, block or fluid
registrations require restarting the game.

```js
ServerEvents.recipes(event => {
    event.recipes.create.pressing('create:iron_sheet', 'minecraft:iron_ingot')
        .id('kubejs:example/iron_sheet')
})
```

The example demonstrates a builder, rather than adding a requested production
recipe. Use the installed schema directly for supported recipe types; do not
add a function that merely renames its constructor or wraps recipe JSON.
Keep generators that calculate recipes, create related families or enforce
optional-mod and machine-capacity rules. Give new recipes deliberate IDs and
preserve existing IDs; generated IDs can vary with recipe contents or order.

| Operation | Contract |
| --- | --- |
| `event.recipes.<mod>.<type>(...)` | Call the registered schema constructor. Argument order is schema-specific. |
| `event.custom(json)` | Supply the serializer's actual JSON, including `type`. It still passes through available KubeJS schema parsing. It is not an escape from invalid codecs or machine limits. |
| `event.remove(filter)` | Remove matching recipes. Prefer exact `id` for a specific recipe and `type` for an intentionally retired serializer family. |
| `event.replaceInput(filter, match, replacement)` | Replace inputs recognized by the schema. |
| `event.replaceOutput(filter, match, replacement)` | Replace outputs recognized by the schema. |
| `event.forEachRecipe(filter, recipe => ...)` | Inspect or edit each matching `KubeRecipe`. |
| `event.countRecipes(filter)`, `containsRecipe(filter)` | Count or test matching recipes. |
| `event.findRecipes(filter)`, `findRecipeIds(filter)` | Obtain recipes or IDs matching the filter. |
| `recipe.id(id)`, `group(name)` | Set the stable ID or recipe group. |
| `recipe.get(key)`, `set(key, value)` | Read or write schema fields; use the exact schema key. |
| `recipe.merge(json)` | Merge raw recipe data; verify the resulting serializer shape. |
| `recipe.remove()` | Remove this recipe. |

Useful filters include `{ id: 'mod:path' }`, `{ type: 'mod:type' }`,
`{ mod: 'mod' }`, `{ input: '#c:ingots/iron' }` and
`{ output: 'minecraft:iron_ingot' }`. Combined fields narrow a filter. Input
and output matching depend on schema roles; arbitrary nested JSON is not
automatically recognized as an ingredient or output. Check the match count
before a broad replacement. Tags must actually exist in the target instance;
do not invent `forge:` aliases.

`damageIngredient(slotFilter, amount)`, `keepIngredient(slotFilter)`,
`replaceIngredient(slotFilter, stack)`, `consumeIngredient(slotFilter)` and
`customIngredientAction(slotFilter, actionId)` exist on `KubeRecipe`.
They are crafting ingredient actions, not a universal machine-catalyst API.
Use the native serializer's mold, held-item, reusable-tool or equipment-upgrade
contract for those systems. `modifyResult(id)` names a registered result
handler; it is not the old inline result callback API.

## Values, Counts And JSON

Builder arguments and serialized JSON are different representations. Prefer
ordinary item/count strings and explicit fluid-amount strings wherever the
receiving schema preserves their meaning. Use callable `Item(...)` / `Fluid(...)`
descriptors for required metadata or explicit item/fluid identity, and native
`.of(...)` values when the receiver needs a real stack. Reserve raw JSON for a
serializer's actual data contract.

| Value | Builder-facing form | Common serialized form |
| --- | --- | --- |
| Item ingredient | `'minecraft:iron_ingot'`, `Ingredient.of('#c:ingots/iron')` | `{ "item": "minecraft:iron_ingot" }` or `{ "tag": "c:ingots/iron" }` |
| Ordinary output stack | `'2x minecraft:iron_ingot'` | `{ "id": "minecraft:iron_ingot", "count": 2 }` |
| Chance item output in a supported field | `Item('minecraft:flint').withChance(0.25)` | Receiver-specific output entry; native Create fixtures use `{ "id": "minecraft:flint", "chance": 0.25 }`. |
| Assembly final-result weight | `Item('minecraft:glass').withWeight(0.76)` | Create stores the relative weight in its native `chance` field. |
| Ordinary fluid output where strings are accepted | `'250x minecraft:water'` | `{ "id": "minecraft:water", "amount": 250 }` |
| Fluid input in Core-patched Create mixed fields | `Fluid('250x minecraft:water')` | Native Create fixtures use `{ "type": "neoforge:single", "fluid": "minecraft:water", "amount": 250 }`; Core uses its entry bridge. |
| Fluid-tag input in Core-patched Create mixed fields | `Fluid('250x #cwi:water')` | Native Create fixtures use `{ "type": "neoforge:tag", "tag": "cwi:water", "amount": 250 }`; Core uses its entry bridge. |
| Explicit fluid in a supported mixed Core machine field | `Fluid('250x minecraft:water')` | Native machine fluid entry; see Core's input/output contracts. |
| Native concrete stack | `Item.of('minecraft:iron_ingot', 2)`, `Fluid.of('minecraft:water', 250)` | Stack codecs; not recipe metadata descriptors. |

In upstream Create mixed input components, a bare `#tag` can mean a fluid
ingredient. Use `Ingredient.of('#item:tag')` when explicit item identity is
needed; do not change existing tag meanings during a mechanical migration.
Core's currently patched mixed components instead prioritize items for raw
strings, including amount/tag strings. Use explicit fluid identity there.
For a Create output outside callable coverage, keep
`CreateItem.of(Item.of('minecraft:flint'), 0.25)`. That wrapper clamps its chance
argument to the usual range; plain `{ id, chance }` arguments also pass through
it. Create's native `ProcessingOutput` constructor can retain values outside
that range. Compare the existing effective payload before migration; do not
turn an old clamped value into a different assembly weight.

These JSON examples describe the named boundary, not every serializer.
NeoEcoAE, for example, uses flat fluid ingredients without the same Create
envelope. Casting wraps its output. Core machines have their own counted
input/output types. Components belong to a stack/component codec, not an
arbitrary `nbt` field copied from 1.20.1.

Use `'2x minecraft:iron_ingot'` for counted item values where the receiver
supports that shorthand, and `Item.of(...)` when a typed stack or component
state is required. Do not copy an ingredient's `{ item: ... }` form into an
output that expects `{ id: ... }`.

Keep fluid amounts explicit and use the grammar `'250x #cwi:water'`, with `#`
before the tag ID. Raw fluid strings remain appropriate only where the actual
receiving components accept them. Core-backed addon mixed inputs still using
`cwi:create_fluid_ingredient`, such as Diesel Generators fermenting, intercept
raw tags as item ingredients: retain `Fluid.sizedIngredientOf('#cwi:water', 250)`
there. Current Core machine and patched native processing unions need
`Fluid(...)` or a native typed fluid value instead, including Create mixing,
TFMG vat recipes and blast-furnace results.

`Fluid.of(...)` creates concrete fluid stacks and does not accept tags as fluid
ingredients. Callable `Fluid(...)` can represent an input tag only in a supported
receiver. Output tags are rejected; choose a concrete item/fluid ID. The old `AddItem`,
`AddFluid` and `createRecipe*` conversion functions are retired; their
intermediate object shapes are not a new recipe-writing API.

Create's count spreading matters: three repeated item ingredients consume
three items; they are not three alternatives. An array within an ingredient
can instead represent alternatives. Preserve that nesting. Do not merge
repeated entries into raw `{ item, count }` JSON unless the native input
codec explicitly supports counted ingredients.

Unless stated otherwise, duration is in ticks and fluid amount is in mB.
Twenty ticks are one second at normal game speed. A schema accepting many
inputs does not prove that a machine has
enough physical slots, fluid tanks, output capacity or processing support.

### Callable Adapter Coverage

The following coverage was checked in the installed Core
`build.20261108050558` on 9 November 2026, using `RecipeValueAdapters`,
`NativeRecipeTypes` and the installed schemas. It extends the initial callable
API release; a historical support list is not the current complete boundary.

For the native processing types listed below, `CwiNativeProcessingSchemas`
replaces the original `ingredients` / `results` components with Core machine
item/fluid unions, preserves the other schema fields and constructors, and
adds `.priority(...)`, `.outputPool(...)` and `.showOutputs(...)`. It does not
replace their native machines. Raw amount/tag strings have item priority in
these unions; use `Fluid(...)` or native typed fluid values. Earlier upstream
schema dumps and recipe-equivalence tests predate this installed patch.

| Recipe types | Descriptor fields |
| --- | --- |
| `cwi:blast_furnace_processing`, `cwi:mixing_vessel_mixing`, `cwi:incubating` | `ingredients`, `results`; Core machine entry rules apply. Incubator entries are item-only. |
| `create:sequenced_assembly` | `ingredient`, `results`, `transitional_item`; final results use `.withWeight(...)`. |
| `create:item_application` | `ingredients`, `results`; Core's manual `.heldItem(...)` and `.drops(...)` have their own item-entry adapters. |
| `create:mixing`, `create:compacting`, `createmetallurgy:melting`, `createmetallurgy:alloying` | `ingredients`, `results`, through Core's native basin adapters. |
| `create:milling`, `create:crushing`, `create:cutting`, `createaddition:rolling`, `vintageimprovements:vibrating` | `ingredients`, `results`; item-only native adapters. |
| `create:pressing`, `create:filling`, `create:deploying`, `create:emptying` | `ingredients`, `results`; native action slots and restrictions apply. |
| `tfmg:distillation`, `createdieselgenerators:distillation` | `ingredients`, `results`; fluid-only native tower adapters. |
| `tfmg:vat`, `tfmg:vat_machine_recipe`, `vintageimprovements:centrifugation`, `rubberworks:compressing` | `ingredients`, `results`; retain the target serializer's native item/fluid channels. Both TFMG vat builders use the settings documented below. |

Coverage permits complete descriptors as entries; it does not permit putting
them inside arbitrary raw objects or `event.custom(...)`. It also does not
replace native strings, stacks or ingredients in other schemas. Keep native
values for unsupported receivers instead of adding a forwarding helper or a
`.toStack()` call solely to use a callable factory.

Supported options still depend on the receiver. Ordinary chance outputs use
`.withChance(...)`; assembly results use positive relative `.withWeight(...)`.
Native machine entries reject weights. Create's action recipes require one
item per item-input slot and guaranteed consumption, reject periodic IO, and
require deterministic fluid results. Native adapters reject energy tool costs;
several also reject catalysts and durability tools. Core incubators reject
advanced IO and require one count-one item input without timing metadata.
Read [Core's entry contracts](../core_mods/core/CWI_CORE_API.md#native-machine-recipes)
before using catalyst, damage or interval options; API presence alone does not
make every combination legal.

Output pools use their dedicated `.outputPool(...)` adapter and concrete item
entries with optional weights. Do not put `.withWeight(...)` into an ordinary
machine `results` list. Unsupported options fail instead of being silently
ignored. Descriptor chances and weights must also survive conversion to the
native numeric range; syntax acceptance is not a runtime or JEI test.

## Vanilla Crafting And Cooking

These aliases are available directly on the recipe event. The corresponding
native factories also appear under `event.recipes.minecraft`.

By default `event.shaped` and `event.shapeless` select `kubejs:shaped` and
`kubejs:shapeless`, allowing KubeJS crafting controls and ingredient actions.
The native vanilla factories are
`event.recipes.minecraft.crafting_shaped(result, pattern, key)` and
`event.recipes.minecraft.crafting_shapeless(result, ingredients)`;
`event.vanillaShaped` and `event.vanillaShapeless` select those native schemas.
Do not assume native vanilla crafting executes KubeJS-only ingredient actions.

| Factory | Ordered constructor arguments | Optional fields and useful functions |
| --- | --- | --- |
| `event.shaped` | `result, pattern, key` | `noMirror()`, `noShrink()`, `noNotification()`, `buildingCategory()`, `redstoneCategory()`, `equipmentCategory()` |
| `event.shapeless` | `result, ingredients` | Sized ingredient spreading; recipe category defaults to `misc`. |
| `event.smelting`, `blasting`, `smoking`, `campfireCooking` | `result, ingredient, experience?, cookingtime?` | `xp(number)` / `experience(number)`; `time(ticks)` / `cookingTime(ticks)` |
| `event.stonecutting` | `result, ingredient` | Result is an ordinary stack. |
| `event.smithing` | `result, template, base, addition` | Three-argument `result, base, addition` constructor supplies the netherite upgrade template. |
| `event.smithingTrim` | `template, base, addition` | Trim behavior is native; there is no ordinary fixed `result` field. |

```js
ServerEvents.recipes(event => {
    event.shaped('minecraft:iron_bars', ['III', 'III'], {
        I: 'minecraft:iron_ingot'
    }).id('kubejs:example/iron_bars')

    event.smelting('minecraft:iron_ingot', 'minecraft:raw_iron')
        .xp(0.7)
        .cookingTime(200)
        .id('kubejs:example/iron_smelting')
})
```

The installed cooking schema defaults experience to `0` and cooking time to
`200`. Those are KubeJS schema defaults shared by these inherited schemas;
do not assume every vanilla/native cooking serializer has the same omitted
time. Specify intended production times.

Shaped defaults are mirror `true`, shrink `true`, category `misc`, and
show-notification `true`. Mirror/shrink and category/notification keys are
excluded from its main positional constructor. Mechanical crafting and
KubeJS crafting can permit patterns beyond the ordinary player grid;
preserve CWI's intentional automation recipes rather than treating every
large pattern as an error.

Core changes the smithing-transform template component to an optional
ingredient so an explicitly empty template can survive schema parsing.
Do not confuse this with the three-argument constructor, which supplies a
netherite template rather than an empty one.

## Create

The installed KubeJS Create integration supplies 21 JSON schema resources:
17 concrete types and four reusable `base/` parents. All factory paths below
are `event.recipes.create.<type>`.

The shared field table below describes those upstream resources. Current Core
replaces the IO components for [the native adapter types](#callable-adapter-coverage)
while retaining their non-IO fields and constructors. Use the final registered
schema for writing recipes; reading an upstream resource alone misses that patch.

### Shared Processing Schema

| Key, in constructor order | Role and accepted value | Schema default |
| --- | --- | --- |
| `results` | Output list of fluid stacks or `create:processing_output` | Required |
| `ingredients` | Input list of Create sized fluid ingredients or item ingredients; counted item arguments spread into repeated entries | Required |
| `processing_time` | Input, ticks | `100` |
| `heat_requirement` | Input, Create heat condition; excluded from positional constructor | `none` |

Use `.processingTime(ticks)`, `.heated()` and `.superheated()`. Generated IDs
use `results` as the unique field. `base/processing_with_time` always writes
`processing_time`, including the default; `base/processing_unwrapped` adds
no extra fields. Always-write does not mean a required positional argument.

| Concrete type | Parent or extra contract | Current pack use |
| --- | --- | --- |
| `pressing` | Shared processing | Builder calls |
| `milling`, `cutting`, `crushing` | Processing with always-written time | Builder calls |
| `mixing`, `compacting` | Processing unwrapped | Builder calls |
| `filling` | Shared processing | Direct builder calls |
| `splashing` | Shared processing | Builder calls |
| `deploying` | Item application parent | Builder calls |
| `item_application` | Item application parent, extended by Core for manual interactions | Builder calls; see [extended item application](#extended-item-application) |
| `sandpaper_polishing` | Shared processing | Builder calls |
| `emptying`, `haunting` | Shared processing | Available installed extensions |
| `basin`, `conversion` | Shared processing | Installed schemas; do not infer a new machine or progression route from their names |
| `mechanical_crafting` | Shaped schema plus `accept_mirrored` | Builder calls |
| `sequenced_assembly` | Separate contract below | Builder calls |

The item-application parent adds `keep_held_item`, default `false`, excluded
from the normal constructor. `.keepHeldItem()` sets it to true. Use that
serializer behavior for a reusable applied item; do not replace it with an
unrelated crafting ingredient action.

Mechanical crafting takes `result, pattern, key` and adds optional
`accept_mirrored = true`, always written. `.acceptMirrored(false)` sets the
native key. This differs from KubeJS crafting's `kubejs:mirror` flag.

### Sequenced Assembly

| Key, in order | Contract |
| --- | --- |
| `results` | List of Create processing item outputs; this schema does not use the fluid-or-item output union. |
| `ingredient` | One starting ingredient. |
| `sequence` | Ordered list of nested processing recipes. |
| `transitional_item` | Create processing output; schema default is `create:incomplete_precision_mechanism`. Set the pack's intended intermediate explicitly. |
| `loops` | Integer at least zero, default `5`. Set deliberately; do not inherit the historical four-loop assumption. |

Use `.transitionalItem(id)` and `.loops(number)` after the constructor.
Each step must accept and return the same transitional item while any applied
items or fluids retain their authored order. Do not sort the steps or replace
their outputs with the final product. Only serializers supported as sequence
steps will work; the generic nested-recipe component does not prove that every
recipe type can run on a belt.

For a current complete example, see the
[lockbox sequence](../../kubejs/server_scripts/progression/mechanical/lockbox.js).
Use `Item(id).withWeight(weight)` for final-pool entries that need a weight;
ordinary deterministic values remain strings. Callable `Item(...)` is a Core
recipe descriptor, separate from native `Item.of(...)`. Calling
`Item.of(...).withChance(...)` still throws the Minecraft 1.21 unsupported-method
error; adding callable support did not restore that native stack method.

For ordinary processing, `chance` describes that output's roll. In sequenced
assembly, the native result-pool code sums these values and selects one output
proportionally: they act as relative weights. A value of `0.8` does not by
itself guarantee an 80% final product if the complete pool sums to another
value. Preserve the whole authored result pool and output order.

## Create Metallurgy

The installed mod's `CreateMetallurgyKJS` plugin registers these schemas
programmatically. They are native integration support, not schemas to recreate
from the old tutorial.

Core's native processing layer currently replaces IO components for `melting`
and `alloying`; the table's inherited Create contract identifies their upstream
baseline. Casting and foundry recipes retain their separate components.

| Factory under `event.recipes.createmetallurgy` | Ordered fields | Notes |
| --- | --- | --- |
| `alloying` | `results, ingredients, processing_time?`; heat excluded | Create shared processing contract. |
| `melting`, `grinding` | Same | Create processing with always-written time. `grinding` is an available installed extension. |
| `casting_in_table`, `casting_in_basin` | `result, ingredients, processing_time?, mold_consumed?` | Casting-output component and mold behavior below. |
| `bulk_melting` | `results, ingredients, processing_time?`; heat bounds excluded | Foundry with always-written time. |
| `entity_melting` | Foundry schema extended with the native entity ingredient | Installed extension; inspect a native entity fixture before adding a recipe. |

Casting time defaults to `100` in the schema and is always written;
`mold_consumed` defaults to `false`. Omit its setter to keep the mold; use
`.moldConsumed()` only when the recipe intentionally consumes it. Do not add
`.set('mold_consumed', false)` for retention. The casting serializer's omitted-time default is `0`,
different from the schema default; retain explicit CWI durations.

For basin `melting`, use `.heated()` or `.superheated()` when required,
as for Create mixing. Foundry `bulk_melting` uses the separate numeric heat
bounds below; do not replace those bounds with basin heat methods.

Casting raw JSON wraps the result stack:

```json
{
    "type": "createmetallurgy:casting_in_table",
    "ingredients": [
        { "type": "neoforge:single", "fluid": "createmetallurgy:molten_brass", "amount": 90 },
        { "item": "createmetallurgy:graphite_plate_mold" }
    ],
    "processing_time": 60,
    "result": { "item": { "id": "create:brass_sheet", "count": 1 } }
}
```

This is the installed brass-plate fixture's shape and values, not a rebalance
instruction. The native casting-output component creates the required
`result.item` wrapper from a supported stack/string argument. Do not add that
raw JSON envelope around an ordinary builder argument.

Foundry inputs/outputs use the processing item/fluid lists. The heat keys are
literally `minHeatRequirement` and `maxHeatRequirement`, schema defaults
`-25` and `50`, and excluded from the positional constructor. Do not change
them to snake case. Core additionally permits an empty `ingredients` list
for entity melting and writes that list explicitly.

The installed compatibility fix permits up to 36 foundry item ingredient
entries. This preserves repeated ingredient consumption; the physical basin
still has four slots of nine items. It does not authorize arbitrary counted
input JSON or change the machine's tank/output capacity. The main reference
and Core API describe the installed artifact, rather than a concurrent source
checkout.

## Vintage Improvements

The installed JAR has 14 JSON schema resources: 13 concrete types plus
`base/processing_without_time`. The seven types in the first seven rows are
authored through direct schema builders. The remaining types are available
installed extensions.

Unless noted, schemas inherit Create's processing fields. Extra keys follow
the inherited fields and are optional. Prefer named setters for extras instead
of relying on a long positional constructor.

Core additionally replaces IO components for `centrifugation` and `vibrating`
through [the native adapter layer](#callable-adapter-coverage). The extra fields
listed below remain useful; they do not restore the upstream IO parsing rules.

| Type | Base | Extra keys and schema defaults |
| --- | --- | --- |
| `centrifugation` | Processing unwrapped | `minimal_rpm: 100` |
| `coiling` | Processing unwrapped | `spring_color: 10134685`, accepts integer or string |
| `curving` | Processing with time | `mode: 1`, `head_damage: 0`, `item_as_head: minecraft:air` |
| `hammering` | Processing unwrapped | `hammer_blows: 1`, `anvil_block: minecraft:air` |
| `polishing` | Processing with time | `speed_limits: 0`, `fragile: false` |
| `turning` | Processing with time | None |
| `vibrating` | Processing with time | None |
| `leaves_vibrating` | Processing with time | None; Core allows an empty output list. |
| `laser_cutting` | Processing unwrapped | `energy: 0`, `max_charge_rate: 0` |
| `pressurizing` | Processing with time | `secondary_fluid_output: {}`, `secondary_fluid_input: {}`; Core allows an empty primary output list. |
| `vacuumizing` | Processing with time | Same secondary fluid fields as pressurizing. |
| `auto_upgrade`, `auto_smithing` | Processing without time | Only `results` and `ingredients`; Core allows empty outputs. |

Multiword extra keys have snake/camel aliases in their resources, such as
`hammer_blows` / `hammerBlows` and `item_as_head` / `itemAsHead`.
`minimal_rpm` also declares the explicit alias `minimalRPM`. Inspect the schema
dump for generated setter names rather than changing the canonical JSON keys.

Current CWI coiling recipes explicitly set `.springColor('000000')`; omitting
it would use the schema's different default. Likewise, preserve authored
`.hammerBlows(...)`, `.speedLimits(...)`, `.itemAsHead(...)` and durations
when converting an existing recipe.

Secondary-fluid fields accept either an optional fluid stack or an integer
in the upstream schema. That type union alone does not establish what the
integer means to the native machine. Use the pack's existing shape or inspect
the serializer and fixture before introducing that alternative.

## Core Addon Compatibility Schemas

Core supplies fallback schemas for installed addons whose recipe types lack
dedicated schemas. These are Core integration features, not claims that every
upstream addon ships a KubeJS plugin. A fallback is registered only for an
unknown/missing schema and only with the relevant mod loaded. Separate Core
component patches refine selected existing schemas.

The fallback table records the base schemas before native processing patches.
Current Core replaces IO for rolling, both distillation types and the TFMG vat
family listed in [callable coverage](#callable-adapter-coverage). Their extra
fields and constructor order remain; their mixed IO uses Core entry components
instead of the fallback `cwi:create_fluid_ingredient` / processing-output pair.

### Shared Fallback Processing Contract

`results, ingredients, [required extra fields], processing_time?` is the
common constructor order. `results` accepts a list or single value of fluid
stacks or Core's processing-output component. `ingredients` accepts a list or
single value of item or `cwi:create_fluid_ingredient` values and spreads
counted item arguments. Time defaults to `100`. Heat defaults to `none`, is
excluded from positional arguments, and has `.heated()` / `.superheated()`
functions. A type marked “writes time” always writes the optional default.

| Mod and factory | Fields beyond shared IO | Time behavior | Current usage |
| --- | --- | --- | --- |
| `createaddition:rolling` | None | Optional | Direct builder |
| `createaddition:charging` | Required `energy`, `max_charge_rate`, both integers | Optional | Direct builder |
| `createdieselgenerators:hammering`, `wire_cutting` | None | Optional | Direct builders |
| `createdieselgenerators:distillation` | None | Writes time | Direct builder |
| `createdieselgenerators:basin_fermenting`, `bulk_fermenting` | None | Writes time | Generated by `addFermentingRecipes` |
| `tfmg:coking`, `distillation` | None | Writes time | Direct builders |
| `tfmg:vat`, `tfmg:vat_machine_recipe` | Vat fields below | Writes time | Direct builders |
| `ratatouille:threshing` | None | Writes time | Direct builder |
| `ratatouille:demolding` | None | Optional | Direct builder |

`createaddition:liquid_burning` is different: constructor order is
`ingredients, burn_time, superheated?`. Its ingredients are fluid-only,
`burn_time` is a required integer, and `superheated` defaults to false.
`results` is excluded and forced to an always-written empty list. Do not
model liquid burning as a fluid-output recipe or use its duration field name
for other processing types.

The following vat, casting and fermentation methods are available in installed
Core `build.20261123043000`. Both `event.recipes.tfmg.vat(...)` and
`event.recipes.tfmg.vat_machine_recipe(...)` expose these direct methods:

| Method | Meaning |
| --- | --- |
| `.minSize(number)` | Minimum vat size. Use it for recipes that need a vat larger than size 1. |
| `.allowVatTypes(idOrList)` | Allowed vat types. Pass one ID directly, such as `.allowVatTypes('tfmg:steel')`. |
| `.machines(idOrList)` | Required attachments on the same vat. Pass one ID directly, such as `.machines('tfmg:mixer')`. |
| `.heatLevel(number)` | Numeric TFMG heat requirement. |
| `.pressure(number)` | Numeric TFMG pressure requirement. |

Use these methods instead of generic `.set(...)`; `.allowVatTypes(...)` is the
preferred spelling, while `.allowedVatTypes(...)` remains a compatibility alias.
Omit setters for unrestricted size, vat type, heat or pressure. Omit
`.machines(...)` when the recipe needs no attachments. Use an array when a setter
needs multiple IDs. Current CWI recipes retain numeric heat levels 2
for `heated` and 3 for `superheated`; these are vat `.heatLevel(...)` values,
not basin `.heated()` / `.superheated()` calls.

Every machine list entry requires a separate matching attachment on the same
vat, rather than offering alternatives. Repeated IDs require separate copies.
For installed TFMG 1.3.3a, use `tfmg:mixer` for mixing mode:
`.machines(['tfmg:mixer', 'tfmg:freezer'])` requires both attachments. This
machine ID correction does not rename recipe IDs such as
`tfmg:mixing/asphalt_mixture` in removal lists.

Use actual vat type IDs instead of the former helper's legacy block-name inputs:
`tfmg:steel_vat` → `tfmg:steel`, `tfmg:firebrick_lined_vat` → `tfmg:fireproof`,
and `tfmg:cast_iron_vat` → `tfmg:cast_iron`. Those old names required explicit
translation; the native serializer does not promise universal aliases.

Core now provides `event.recipes.cwi.fermenting(outputs, inputs, processingTime?)`
for one declaration generating both native fermentation variants. Chained heat,
time and IO apply to both; bulk is skipped above nine expanded item inputs.
See [the complete contract](../core_mods/core/CWI_CORE_API.md#combined-fermenting-builder).
Production scripts retain `addFermentingRecipes` and its existing route selection
and nine-item bulk-input guard. Its heat argument maps `heated` to `.heated()`
and `superheated` to `.superheated()` on each native variant; omit these calls
when no heat is required. Do not migrate this helper to the combined builder
incidentally. Both native fermentation variants now permit six item outputs and
two fluid outputs; output stack counts do not multiply result slots. Use the
native single-variant builders when only basin or bulk is wanted.

Core also patches existing smithing, Vintage and Metallurgy fields
as described in their respective sections. Compare emitted JSON, IDs,
components and machine behavior whenever changing an existing recipe's
construction method; schema defaults alone do not prove equivalence.

### Native CWI Recipe Families

The native machine, conversion and fan families summarized here are:
`cwi:blast_furnace_processing`, `cwi:mixing_vessel_mixing`, `cwi:incubating`,
`cwi:block_conversion`, `cwi:depot_conversion`, `cwi:equipment_upgrade`,
`cwi:corroding` and `cwi:sterilzing`. The last spelling is the actual installed
ID. Read [CWI Core API](../core_mods/core/CWI_CORE_API.md) for their exact schemas, constraints,
chance output types, catalyst tags, effects and examples. Do not duplicate
those native serializers with old MBD2 scripts or a second JS implementation.

The three machine factories use `(results, ingredients)` and the canonical
`.results(value)` / `.ingredients(value)` setters; these replace the entire
corresponding list. Old `.itemInputs(...)`, `.fluidInputs(...)`,
`.itemOutputs(...)`, `.fluidOutputs(...)`, `.inputs(...)` and `.outputs(...)`
are not registered by the current machine schemas. Use direct authored
blast-furnace and mixing-vessel declarations rather than tables plus a
forwarding loop. Keep the incubator's genuine microbe-variant generator.

Material helpers return strings: `powder('iron')` works as an item ingredient.
Both furnace and vessel results accept items and fluids. Their mixed fields
try ordinary strings as items first, so use `Fluid(molten('steel', 90))` or
`Fluid('250x minecraft:water')` for a fluid entry, including furnace results.
Item strings remain plain; chance or other metadata can use `Item(...)`.
Follow the Core reference for field bounds and actual machine storage limits.

### Native World Rule Recipes

These recipe serializers are also authored by
[World Rule Recipes](../../kubejs/server_scripts/recipes/world_rules/). They
configure native interactions and hazards rather than ordinary machine IO.
Use their dedicated fields; callable support in a processing recipe does not
make arbitrary world-rule fields accept recipe descriptors.

| Factory under `event.recipes.cwi` | Main constructor | Important fields |
| --- | --- | --- |
| `block_spouting` | `outputs, input, fluid` | Input/output block-state strings; flat sized fluid ingredient. Outputs list accepts 1–64 entries. |
| `budding_catalysis` | `input, fluid, stages` | Block-state strings; 1–16 growth stages; `.chance(...)`, `.attempts(...)`. |
| `drying` | `output, input, chance` | Input/output block-state strings; chance defaults to `1`. |
| `item_impact` | `input, min_height, actions` | Item ingredient, minimum fall height and 1–64 native impact actions; `.minHeight(...)`. |
| `lockpicking` | `tool, blocks, chance` | Tool ingredient and block IDs; `.durability(...)`, `.lootOnly(...)`, `.silverfishChance(...)`. |
| `inventory_hazard` | `input, damage` | Item ingredient; `.interval(...)`, `.damageType(...)`, effects and protection fields. |
| `fluid_hazard` | `fluid, damage` | Fluid ingredient, not a sized consumption; interval, damage, fire, effects and protection fields. |
| `toxin_exposure` | `input, effect` | Item ingredient and effect; exposure accumulation, optional second ingredient and melee fields. |

All eight also provide a no-argument constructor with named setters. Their
native defaults and runtime rules are documented in
[Core API](../core_mods/core/CWI_CORE_API.md); schema roles alone do not establish when
an action runs or what probability is applied. Keep reusable family generators
when they calculate multiple related rules.

## Extended Item Application

Core extends `event.recipes.create.item_application` while retaining Create's
ordinary `(results, [blockIngredient, heldIngredient])` constructor. Current
manual recipes belong in
[Item Applications](../../kubejs/server_scripts/recipes/item_application.js):
24 progression/resource interactions. The three temporary application examples
were removed; examples in this guide are documentation only.
Write each recipe directly with its builder.

Manual definitions use descriptive `cwi:item_application/<name>` IDs. A
recipe ID's namespace does not select its serializer or change its inputs.

```js
ServerEvents.recipes(event => {
    event.recipes.create.item_application()
        .blockInput('minecraft:moss_block')
        .emptyHand()
        .sneaking()
        .removeBlock()
        .cooldown('0.75s')
        .drops(['minecraft:wheat_seeds'])
        .id('cwi:item_application/manual_scavenging')
})
```

| Builder method | Contract |
| --- | --- |
| `.blockInput(idOrBlockTag, optionalStateMap)` | Match a block and optional property values; block tags remain symbolic on reload. |
| `.heldItem(ingredient)` / `.emptyHand()` | Match an applied item or require the interacting hand to be empty. Use plain strings/tags unless metadata is needed. |
| `.sneaking()` / `.sneaking(boolean)` | Require sneaking or standing. Omit for either posture. |
| `.priority(integer)` | Highest priority wins; equal priorities sort by recipe ID. Default `0`. |
| `.keepBlock()` / `.removeBlock()` | Retain or remove the target instead of the ordinary first-block-result transformation. |
| `.damageHeldItem(integer)` / `.consumeHeldItem(integer)` | Explicit item cost; choose one. Empty-hand recipes cannot have either. Consumption returns native crafting remainders. |
| `.keepHeldItem()` | Retain the applied item when no explicit item cost is set. |
| `.cooldown(ticksOrTimeString)` | Per-player recipe cooldown; a nonempty hand also receives the native item cooldown. |
| `.damagePlayer(integer)` | Generic damage; creative players bypass player and item costs. |
| `.drops(array)` | Append supplemental drops, each rolling its whole stack once. Use `Item(...).withChance(...)` for a chance. |
| `.sound(id)` / `.particle(idOrObject)` | Append a sound or supported particle action. |
| `.actions(array)` | Append ordered data actions and conditional groups. |

A no-argument recipe needs `.blockInput(...)` and `.heldItem(...)` or
`.emptyHand()`. Ordinary recipes without `cwi_interaction` retain Create's
runtime and Deployer support. Any Core extension method adds that metadata,
so the recipe becomes **manual only**; a Deployer cannot bypass its conditions.
The inherited `.keepHeldItem()` alone does not add this extension metadata.

Lychee and Petrochem are retired dependencies. Do not restore their schemas,
helpers or example recipes. The removed water-contact, burning and dripstone
Lychee recipe types were deliberately not recreated by this manual migration.

Without an explicit item cost, the extended runtime retains an item when
`.keepHeldItem()` is set; otherwise it damages a damageable item by one or
consumes one ordinary item. A damage cost on a nondamageable item rejects the
attempt. Insufficient counts and cooldowns consume the interaction attempt
without producing effects or falling through to the other hand/vanilla use.

With the ordinary constructor, the first block-item result transforms the
block and compatible properties are copied. A failed transformation roll
retains the original. Other results drop, rolling each stack once. Use
`.drops(...)` for supplemental block items that should drop as items.

### Ordered And Conditional Actions

| Action `type` | Fields |
| --- | --- |
| `set_block` | `block` state string; `copy_properties` defaults to `true`. Explicit target properties override copied values. |
| `drop` | Concrete native `stack`, such as `{ id: 'minecraft:quartz', count: 2 }`; optional `chance`, default `1`. |
| `sound` | Registered `id`; optional `volume` and `pitch`, default `1`. |
| `particle` | Simple particle `id`; optional `count`, `dx`, `dy`, `dz`, `speed`. Block/falling-dust particles also need a `block` state string. |
| `damage_player` | Numeric `amount`; creative players are exempt. |
| `if` | Optional `chance` and `sneaking`; ordered `then` and optional `else` arrays. Both conditions must pass when both are supplied. |

```js
.actions([{ type: 'if', chance: 0.23, then: [
    { type: 'set_block', block: 'kubejs:mossy_phyllite', copy_properties: false },
    { type: 'drop', stack: { id: 'kubejs:crystallum_coccus', count: 1 } }
] }])
```

One conditional group uses one roll for all its actions. Repeated drops stay
separate for independent rolls. Use `copy_properties: false` when a block
change must reset its state; the default copies compatible properties.
Commands, delayed callbacks and arbitrary script functions are not action types. Limits are 128 results, 128 supplemental drops,
128 actions per group, 256 actions total and nested depth 8.

The runtime applies its block mode/native results, supplemental drops and item
costs before the ordered `actions` list. Put related conditional changes in one
`if` action rather than replacing one shared roll with separate result chances.
See [Core API](../core_mods/core/CWI_CORE_API.md#extended-manual-item-application) for the installed
artifact and runtime boundary.

## Available Installed Extensions

These programmatic integrations are present in installed JARs. Current pack
scripts do not author these recipe families; availability does not mean they
belong in progression or are a substitute for the selected CWI machines.

### Rubberworks 1.1.4

| Factory under `event.recipes.rubberworks` | Ordered schema keys |
| --- | --- |
| `sapping` | `results, ingredients` |
| `compressing` | `results, ingredients, processing_time?, heat_requirement?` |

Outputs accept lists of fluid stacks or Create processing outputs. Inputs
accept Create sized fluid ingredients or flat native sized item ingredients.
The native counted-item codec differs from Create's repeated-entry spreading;
preserve the receiving schema's ingredient representation. Compressing time
defaults to 100 and is always written; heat is default-optional. Do not carry
the pack's retired rubber-to-resin conversion
back into production because sapping/compressing schemas exist.

Those are Rubberworks' upstream integration fields. Current Core patches
`compressing` IO through its native adapter; it accepts fluid inputs rather than
item inputs and still requires the compressor's native capabilities. `sapping`
is outside that adapter coverage.

### NeoEcoAE 21.2.12

`event.recipes.neoecoae.cooling(input, coolant, output, max_overclock?)`
has both three- and four-argument constructors. `input` is a flat sized fluid
ingredient. `coolant` is a required nonnegative integer. `output` is a required
optional-fluid-stack component: pass an empty stack/its native `{}` form when
there is no output. `max_overclock` is default-optional and nonnegative; the
schema does not supply a documented numeric default here. The installed water
fixture uses input `{ amount: 100, tag: 'minecraft:water' }`, coolant 1500,
output `{}` and max-overclock 2. Those are fixture values, not universal
defaults.

`event.recipes.neoecoae.integrated_working_station` orders the schema keys
as `energy, inputItems, inputFluid, itemOutput, fluidOutput, processingTicks`.
An explicit five-key constructor uses the first five fields. Energy is a
required nonnegative integer. IO keys are default-optional; item inputs are
optional flat sized ingredients, fluid input is an optional flat sized fluid
ingredient, and outputs are optional native item/fluid stacks.
`processingTicks` is at least 1 and defaults to 100.

The custom recipe class exposes `.require(sizedIngredient)` to append an item
input, `.requireFluid(sizedFluidIngredient)`, `.itemOutput(stack)`,
`.fluidOutput(stack)`, `.energy(number)` and `.processingTicks(number)`.
Keep these exact native camel-case JSON keys. The plugin does not register a
schema for `large_integrated_working_station`; do not infer its builder from
the ordinary workstation schema.

## Coverage And Verification

This reference classifies all current factory calls and custom serializer
families found in uncommented pack source. Guarded generators indicate authored
support, not proof that every route executes in a running game. Current recipe
source is grouped under [recipe domains](../../kubejs/server_scripts/recipes/),
including [chemistry](../../kubejs/server_scripts/recipes/chemistry/),
[metallurgy](../../kubejs/server_scripts/recipes/metallurgy/) and
[biology](../../kubejs/server_scripts/recipes/biology/). Machine acquisition
recipes live separately under [progression](../../kubejs/server_scripts/progression/).
Native machine processing definitions remain ordinary recipe builders in their
production domain. See [Script Organization](SCRIPT_ORGANIZATION.md) for ownership.

Search results that are not added recipe families are explicitly separated:

| Token or resource | Classification |
| --- | --- |
| `createdieselgenerators:compression_molding` | Current removal filter only; no pack recipe addition or builder contract is asserted. |
| `minecraft:blasting` in `world_rules/furnace_experience.js` | Existing-recipe mutation filter; the installed cooking schema is documented above. |
| `minecraft:linear` in loot data | Loot number provider, not a recipe type. |
| `neoforge:single`, `neoforge:tag` | Fluid ingredient codec types, not recipe types. |
| `create:base/...`, `vintageimprovements:base/...`, `minecraft:cooking` | Reusable schema parents, not a claim of a corresponding usable machine. |
| Vanilla special-crafting schemas | Native special handling; unused specialist serializers are deliberately omitted from the detailed writing guide. |
| Embedded Dank Storage / Extended Crafting schemas | KubeJS bundled support resources; not evidence that these mods are installed or used by CWI. |

The original schema inventory used KubeJS `2101.7.2-build.377`;
`2101.7.2-build.381` is installed at this documentation refresh. Current Core
machine resources and callable/native adapter bytecode were rechecked in
`build.20261108050558`. The earlier isolated recipe comparison is historical
evidence, not a fresh runtime test of these installed updates.

Schema resources were also read from KubeJS Create `2101.3.1-build.18` and Vintage
Improvements `0.0.0.8` JARs. Programmatic contracts were inspected in installed
Core, Create Metallurgy `1.0.3`, Rubberworks `1.1.4` and NeoEcoAE `21.2.12`.
Core fallback targets also include Create Addition `1.6.0`, Create Diesel
Generators `1.3.15`, TFMG
`1.3.2a-community` and the installed Ratatouille integration. The main
reference records the current artifact baseline.

Evidence includes actual JSON resources, plugin registration bytecode,
schema keys/components, public Java signatures and current recipe source.
Examples and field tables are statically checked documentation. The production
schema migration separately passed the [native recipe comparison](kubejs.md#recipe-migration-verification);
that does not establish machine operation or recipe-viewer rendering.

Before changing a recipe family, dump the target registered schema with
`/kubejs recipe-schema-json <recipe-type>`, compare emitted JSON with a native
fixture, inspect fresh reload logs and exercise the recipe in its machine.
Refresh ProbeJS definitions after mod changes. Neither editor completion nor
Node syntax checking proves the native serializer or machine accepts a recipe.

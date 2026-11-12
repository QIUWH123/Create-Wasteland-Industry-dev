// priority: 4794

// MiningToolTags
ServerEvents.tags('block', event => {
// PickaxeMineable
    event.remove('minecraft:mineable/axe', 'minecraft:crafting_table')
    event.add('minecraft:mineable/pickaxe', [
        'minecraft:crafting_table',
        'tfmg:rebar_block',
        'tfmg:rebar_floor',
        'tfmg:rebar_wall',
        'tfmg:rebar_pile',
        'tfmg:rebar_stairs',
        'tfmg:rebar_pillar'
    ])

// AxeMineable
    event.add('minecraft:mineable/axe', 'kubejs:dead_leaves')
})

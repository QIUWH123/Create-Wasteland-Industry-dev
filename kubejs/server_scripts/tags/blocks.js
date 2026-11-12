// priority: 4795

// BlockTagAdditions
ServerEvents.tags('block', event => {
// Normal Block Logs
    const blockLogs = event.get('minecraft:logs').getObjectIds()
    event.add('cwi:normal_logs', blockLogs)

// SoulFireBases
    event.add('minecraft:soul_fire_base_blocks', [
        'minecraft:reinforced_deepslate',
        'minecraft:sculk',
        'minecraft:sculk_catalyst'
    ])

// Bedrocks
    event.add('cwi:bedrocks', ['minecraft:bedrock', 'kubejs:eruptive_bedrock'])

// PassiveBoilerHeaters

    event.remove('create:passive_boiler_heaters', 'create:blaze_burner')

// WindmillSails
    event.removeAll('create:windmill_sails')
    event.add('create:windmill_sails', 'create:white_sail')

// WrenchPickupBlocks
    event.add('create:wrench_pickup', [
        'kubejs:rusted_heavy_machinery_casing',
        'kubejs:rusted_industrial_aluminum_casing',
        'kubejs:sealed_wood',
        'kubejs:polished_sealed_wood',
        'kubejs:quality_sealed_wood',
        'kubejs:incomplete_quality_sealed_wood',
        'kubejs:andesite_machine',
        'kubejs:precise_machine',
        'kubejs:industrial_casing',
        'kubejs:stainless_steel_casing',
        'kubejs:incomplete_precise_machine',
        'kubejs:incomplete_mechanical_arm_base',
        'kubejs:incomplete_diesel_engine',
        'kubejs:incomplete_large_diesel_engine',
        'kubejs:incomplete_huge_diesel_engine',
        'kubejs:incomplete_heavy_machinery_casing',
        'kubejs:incomplete_blast_furnace_reinforcement'
    ])

// DeepslateOreReplaceables
    event.add('minecraft:deepslate_ore_replaceables', [
        'kubejs:gneiss',
        'kubejs:schist',
        'minecraft:cobbled_deepslate',
        'kubejs:cobbled_schist',
        'kubejs:cobbled_gneiss',
        'kubejs:gneiss_gravel',
        'kubejs:schist_gravel',
        'kubejs:deepslate_gravel'
    ])

// StoneOreReplaceables
    event.add('minecraft:stone_ore_replaceables', [
        'kubejs:shale',
        'kubejs:rhyolite',
        'minecraft:andesite',
        'minecraft:granite',
        'minecraft:diorite',
        'minecraft:cobblestone',
        'kubejs:cobbled_rhyolite',
        'kubejs:cobbled_andesite',
        'kubejs:cobbled_diorite',
        'kubejs:cobbled_granite',
        'kubejs:cobbled_shale',
        'kubejs:shale_gravel',
        'kubejs:rhyolite_gravel',
        'kubejs:granite_gravel',
        'kubejs:diorite_gravel',
        'kubejs:andesite_gravel'
    ])

// CarverReplaceables
    event.add('minecraft:overworld_carver_replaceables', [
        '#minecraft:base_stone_overworld',
        '#minecraft:terracotta',
        '#minecraft:iron_ores',
        '#minecraft:copper_ores',
        'minecraft:water',
        'minecraft:sandstone',
        'minecraft:red_sandstone',
        'minecraft:calcite',
        'minecraft:packed_ice',
        'minecraft:raw_iron_block',
        'minecraft:raw_copper_block',
        'kubejs:depleted_dirt',
        'kubejs:ashen_depleted_dirt'
    ])

// AridGroundBlocks
    event.add('kubejs:arid_ground', ['#minecraft:stone_ore_replaceables', '#minecraft:deepslate_ore_replaceables'])

// GrimeGroundBlocks
    event.add('kubejs:grime_ground', ['#minecraft:stone_ore_replaceables', '#minecraft:deepslate_ore_replaceables'])

// CobbledStonesBlockTag
    event.add('cwi:cobbled_stones', cobbledStones)

// DepletedDirt
    event.add('minecraft:dead_bush_may_place_on', ['kubejs:depleted_dirt', 'kubejs:ashen_depleted_dirt'])
    event.add('minecraft:sculk_replaceable_world_gen', ['kubejs:depleted_dirt', 'kubejs:ashen_depleted_dirt'])
    event.add('minecraft:moss_replaceable', ['kubejs:depleted_dirt', 'kubejs:ashen_depleted_dirt'])
    event.add('minecraft:depleted_dirt', ['kubejs:depleted_dirt', 'kubejs:ashen_depleted_dirt'])

// SteelArmorBlocks
    event.add('minecraft:wither_immune', [
        'kubejs:steel_armor_safe',
        'kubejs:steel_armor_block',
        'kubejs:steel_armor_penetrated'
    ])
    event.add('minecraft:dragon_immune', [
        'kubejs:steel_armor_safe',
        'kubejs:steel_armor_block',
        'kubejs:steel_armor_penetrated'
    ])
    event.add('create:non_movable', [
        'kubejs:steel_armor_safe',
        'kubejs:steel_armor_block',
        'kubejs:steel_armor_penetrated'
    ])
    event.add('c:relocation_not_supported', [
        'kubejs:steel_armor_safe',
        'kubejs:steel_armor_block',
        'kubejs:steel_armor_penetrated'
    ])
    event.add('minecraft:geode_invalid_blocks', [
        'kubejs:steel_armor_safe',
        'kubejs:steel_armor_block',
        'kubejs:steel_armor_penetrated'
    ])

// FluidContainers
    event.add('cwi:fluid_container', [
        'cwi:mixing_vessel',
        'create:fluid_tank',
        'tfmg:aluminum_fluid_tank',
        'tfmg:cast_iron_fluid_tank',
        'tfmg:steel_fluid_tank',
        'ratatouille:compost_tower',
        'createdieselgenerators:oil_barrel',
        'fluid:smart_gutter_outlet',
        'fluid:gutter_outlet',
        'fluid:fluid_atomizer',
        'create_connected:fluid_vessel'
    ])
})

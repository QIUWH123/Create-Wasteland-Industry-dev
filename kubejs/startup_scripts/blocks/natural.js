// priority: 9400

StartupEvents.registry('block', event => {
// Geological Processing Blocks

    event
        .create('quartzite_deepslate')
        .hardness(1.5)
        .resistance(6)
        .soundType('stone')
        .tagBlock('minecraft:mineable/pickaxe')

    event.create('mossy_phyllite').hardness(1.5).resistance(6).soundType('stone').tagBlock('minecraft:mineable/pickaxe')

// Natural Block

    event
        .create('dead_leaves', 'falling')
        .soundType('glow_lichen')
        .hardness(0.3)
        .resistance(0.3)
        .mapColor('#FF5500')
        .suffocating(false)
        .redstoneConductor(false)
        .defaultCutout()

    event
        .create('pebbles', 'pressure_plate')
        .soundType('stone')
        .hardness(0.3)
        .resistance(0.3)
        .tagBlock('minecraft:mineable/pickaxe')
        .mapColor('#FF5500')
        .suffocating(false)
        .redstoneConductor(false)
        .defaultCutout()

    event
        .create('raw_soil')
        .soundType('mud')
        .hardness(0.8)
        .resistance(0.8)
        .tagBlock('minecraft:mineable/shovel')
        .mapColor('#FF5500')

    event
        .create('soaked_depleted_dirt')
        .soundType('gravel')
        .hardness(0.8)
        .resistance(0.8)
        .tagBlock('minecraft:mineable/shovel')
        .mapColor('#FF5500')

    event
        .create('wet_depleted_dirt')
        .soundType('gravel')
        .hardness(0.8)
        .resistance(0.8)
        .tagBlock('minecraft:mineable/shovel')
        .mapColor('#FF5500')

    event
        .create('depleted_dirt')
        .soundType('gravel')
        .hardness(0.8)
        .resistance(0.8)
        .tagBlock('minecraft:mineable/shovel')
        .mapColor('#FF5500')

    event
        .create('depleted_dirt_slab', 'slab')
        .soundType('gravel')
        .hardness(0.8)
        .resistance(0.8)
        .tagBlock('minecraft:mineable/shovel')
        .mapColor('#FF5500')

    event
        .create('ashen_depleted_dirt')
        .soundType('gravel')
        .hardness(1)
        .resistance(1)
        .tagBlock('minecraft:mineable/shovel')
        .mapColor('#FF5500')

    event
        .create('crystalized_phyllite')
        .soundType('stone')
        .hardness(3)
        .resistance(6)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_wooden_tool')
        .mapColor('#FF5500')

    event
        .create('claystone_biological_sediment')
        .soundType('deepslate')
        .hardness(2)
        .resistance(2)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_wooden_tool')
        .mapColor('#B0965F')

    event
        .create('acidified_darkslate')
        .soundType('deepslate')
        .lightLevel(0.5)
        .hardness(4.5)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_wooden_tool')
        .mapColor('#FF5500')

    event
        .create('wet_biological_sediment')
        .soundType('mud')
        .hardness(1)
        .resistance(1)
        .tagBlock('minecraft:mineable/shovel')
        .mapColor('#FF5500')

    event
        .create('dry_biological_sediment')
        .soundType('deepslate')
        .hardness(2)
        .resistance(2)
        .tagBlock('minecraft:mineable/pickaxe')
        .mapColor('#FF5500')

    event
        .create('decayed_waste_sand', 'falling')
        .soundType('sand')
        .hardness(1)
        .resistance(1)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/shovel')
        .tagBlock('minecraft:needs_wooden_tool')
        .mapColor('#FF5500')

    event
        .create('decayed_waste_sediment')
        .soundType('deepslate')
        .hardness(3)
        .resistance(4.5)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')

    event
        .create('ash_dirt', 'falling')
        .soundType('sand')
        .hardness(1)
        .resistance(1)
        .tagBlock('minecraft:mineable/shovel')
        .mapColor('#FF5500')

    event
        .create('ash_stone')
        .soundType('stone')
        .hardness(2)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_wooden_tool')
        .mapColor('#FF5500')

    event
        .create('dark_ash_stone')
        .soundType('stone')
        .hardness(2)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_wooden_tool')
        .mapColor('#FF5500')

    event
        .create('dark_ash_stone_coal')
        .soundType('stone')
        .hardness(2)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_wooden_tool')
        .mapColor('#FF5500')

    event
        .create('dark_ash_stone_quartz')
        .soundType('stone')
        .hardness(2)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_wooden_tool')
        .mapColor('#FF5500')

    event
        .create('ash_bricks')
        .soundType('deepslate')
        .hardness(2)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_wooden_tool')
        .mapColor('#FF5500')

    event
        .create('scrap_block', 'cardinal')
        .soundType('copper')
        .hardness(2)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')
        .notSolid()
        .redstoneConductor(false)
        .defaultCutout()

    event
        .create('small_scrap_block', 'cardinal')
        .soundType('copper')
        .hardness(2)
        .resistance(2)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')
        .box(0, 0, 0, 16, 8, 16)
        .box(8, 8, 0, 16, 12, 8)
        .box(8, 8, 8, 16, 10, 16)
        .notSolid()
        .redstoneConductor(false)
        .defaultCutout()

    event
        .create('compressed_stone')
        .soundType('stone')
        .hardness(3.5)
        .resistance(3.5)
        .requiresTool(true)
        .notSolid()
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')

    event.create('eruptive_bedrock').soundType('stone').hardness(-1).resistance(1000).lightLevel(1).mapColor('#FF5500')
})

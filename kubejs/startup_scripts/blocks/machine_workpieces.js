// priority: 9396

StartupEvents.registry('block', event => {
    event
        .create('incomplete_furnace')
        .soundType('polished_deepslate')
        .hardness(3)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#B0965F')

    event
        .create('incomplete_crafting_table')
        .soundType('polished_deepslate')
        .hardness(3)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#705948')

    event
        .create('mixer_head')
        .parentModel('kubejs:block/mixer_head')
        .soundType('copper')
        .hardness(2)
        .resistance(2.5)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')
        .notSolid()
        .redstoneConductor(false)
        .suffocating(false)
        .defaultCutout()

    event
        .create('incomplete_mixing_vessel')
        .soundType('copper')
        .parentModel('kubejs:block/mixing_vessel')
        .hardness(2)
        .resistance(2.5)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')
        .notSolid()
        .redstoneConductor(false)
        .suffocating(false)
        .defaultCutout()
})

// priority: 9397

StartupEvents.registry('block', event => {
    event
        .create('weathered_glass')
        .soundType('glass')
        .hardness(0.8)
        .resistance(0.8)
        .requiresTool(true)
        .mapColor('#FF5500')
        .suffocating(false)
        .redstoneConductor(false)
        .defaultCutout()

    event
        .create('cracked_glass')
        .soundType('glass')
        .hardness(0.6)
        .resistance(0.6)
        .requiresTool(true)
        .mapColor('#FF5500')

    event
        .create('devitrified_glass')
        .soundType('glass')
        .hardness(0.8)
        .resistance(0.8)
        .requiresTool(true)
        .mapColor('#FF5500')

    event
        .create('pressed_glass_blank')
        .soundType('glass')
        .hardness(0.6)
        .resistance(0.6)
        .requiresTool(true)
        .mapColor('#FF5500')

    event
        .create('quenched_glass_blank')
        .soundType('glass')
        .hardness(0.6)
        .resistance(0.6)
        .requiresTool(true)
        .mapColor('#FF5500')

    event
        .create('heated_glass')
        .soundType('glass')
        .hardness(0.6)
        .resistance(0.6)
        .requiresTool(true)
        .mapColor('#FF5500')
        .suffocating(false)
        .redstoneConductor(false)
        .defaultCutout()
        .defaultTranslucent()

    event
        .create('ion_exchanged_glass_blank')
        .soundType('glass')
        .hardness(2)
        .resistance(2)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')
        .suffocating(false)
        .redstoneConductor(false)
        .defaultCutout()
        .defaultTranslucent()

    event
        .create('quenched_tempered_glass_blank')
        .soundType('glass')
        .hardness(2)
        .resistance(2)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')
        .suffocating(false)
        .redstoneConductor(false)
        .defaultCutout()
        .defaultTranslucent()

    event
        .create('tempered_glass')
        .soundType('glass')
        .hardness(3)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')
        .suffocating(false)
        .redstoneConductor(false)
        .defaultCutout()

    event
        .create('reinforced_ash_brick')
        .texture('kubejs:block/ash_brick_base_top')
        .soundType('polished_deepslate')
        .hardness(3)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#B0965F')

    event
        .create('ash_brick_base')
        .soundType('polished_deepslate')
        .hardness(3)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .tagBoth('cwi:ores')
        .mapColor('#B0965F')
})

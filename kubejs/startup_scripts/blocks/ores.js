// priority: 9399

StartupEvents.registry('block', event => {
// Ores

    event
        .create('quartz_ore')
        .texture('kubejs:block/ores/quartz_ore')
        .stoneSoundType()
        .hardness(3)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')

    event
        .create('sulfur_ore')
        .texture('kubejs:block/ores/sulfur_ore')
        .stoneSoundType()
        .hardness(3)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')

    event
        .create('tin_ore')
        .texture('kubejs:block/ores/tin_ore')
        .stoneSoundType()
        .hardness(3)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')

    event
        .create('silver_ore')
        .texture('kubejs:block/ores/silver_ore')
        .stoneSoundType()
        .hardness(3)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_iron_tool')
        .mapColor('#FF5500')

    event
        .create('fluorite_ore')
        .texture('kubejs:block/ores/fluorite_ore')
        .stoneSoundType()
        .hardness(3)
        .resistance(3)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_iron_tool')
        .mapColor('#FF5500')

// Deepslate Ores

    event
        .create('deepslate_tin_ore')
        .texture('kubejs:block/ores/deepslate_tin_ore')
        .soundType('deepslate')
        .hardness(3)
        .resistance(4.5)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')

    event
        .create('deepslate_sulfur_ore')
        .texture('kubejs:block/ores/deepslate_sulfur_ore')
        .soundType('deepslate')
        .hardness(3)
        .resistance(4.5)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')

    event
        .create('deepslate_silver_ore')
        .texture('kubejs:block/ores/deepslate_silver_ore')
        .soundType('deepslate')
        .hardness(3)
        .resistance(4.5)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_iron_tool')
        .mapColor('#FF5500')

    event
        .create('deepslate_quartz_ore')
        .texture('kubejs:block/ores/deepslate_quartz_ore')
        .soundType('deepslate')
        .hardness(3)
        .resistance(4.5)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')

    event
        .create('deepslate_fluorite_ore')
        .texture('kubejs:block/ores/deepslate_fluorite_ore')
        .soundType('deepslate')
        .hardness(3)
        .resistance(4.5)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')
})

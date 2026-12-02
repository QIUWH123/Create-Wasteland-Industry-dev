// priority: 9100

StartupEvents.registry('block', event => {
    const materials = [
        {
            id: 'wooden',
            sound: 'wood',
            hardness: 1.5,
            resistance: 6,
            tool: 'axe',
            requiresTool: false,
            tier: null,
            color: '#8F7748'
        },
        {
            id: 'andesite_alloy',
            sound: 'stone',
            hardness: 3,
            resistance: 6,
            tool: 'pickaxe',
            requiresTool: true,
            tier: 'stone',
            color: '#7F7F7F'
        },
        {
            id: 'copper',
            sound: 'metal',
            hardness: 3,
            resistance: 6,
            tool: 'pickaxe',
            requiresTool: true,
            tier: 'stone',
            color: '#D37A50'
        },
        {
            id: 'brass',
            sound: 'metal',
            hardness: 3,
            resistance: 6,
            tool: 'pickaxe',
            requiresTool: true,
            tier: 'stone',
            color: '#C5A94E'
        },
        {
            id: 'industrial_iron',
            sound: 'metal',
            hardness: 3,
            resistance: 6,
            tool: 'pickaxe',
            requiresTool: true,
            tier: 'stone',
            color: '#686868'
        },
        {
            id: 'stainless_steel',
            sound: 'metal',
            hardness: 6,
            resistance: 12,
            tool: 'pickaxe',
            requiresTool: true,
            tier: 'iron',
            color: '#BEC6CA'
        }
    ]

    const variants = [
        { type: 'cogwheel', rotating: 'cogwheel_shaftless' },
        { type: 'large_cogwheel', rotating: 'large_cogwheel_shaftless' },
        { type: 'shaftless_cogwheel', rotating: 'cogwheel_shaftless' },
        { type: 'large_shaftless_cogwheel', rotating: 'large_cogwheel_shaftless' }
    ]

    materials.forEach(material => {
        const models = `kubejs:block/cogwheels/${material.id}/`

        variants.forEach(variant => {
            const block = event
                .create(`${material.id}_${variant.type}`, variant.type)
                .model('cogwheel', `${models}${variant.rotating}`)
                .soundType(material.sound)
                .hardness(material.hardness)
                .resistance(material.resistance)
                .requiresTool(material.requiresTool)
                .tagBlock(`minecraft:mineable/${material.tool}`)
                .mapColor(material.color)
                .noValidSpawns(true)
                .chain()

            if (material.tier !== null) {
                block.tagBlock(`minecraft:needs_${material.tier}_tool`)
            }
        })
    })

    event.create('reinforced_glass', 'casing')
        .replaceTexture('block', 'kubejs:block/casings/reinforced_glass')
        .replaceTexture('connected', 'kubejs:block/casings/reinforced_glass_connected')
        .soundType('metal')
        .hardness(3)
        .resistance(6)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')
        .suffocating(false)
        .redstoneConductor(false)
        .defaultCutout()

    event.create('industrial_casing', 'casing')
        .replaceTexture('block', 'kubejs:block/casings/industrial_casing')
        .replaceTexture('connected', 'kubejs:block/casings/industrial_casing_connected')
        .replaceTexture('encased_cogwheel_side', 'kubejs:block/casings/industrial_encased_cogwheel_side')
        .replaceTexture('encased_cogwheel_side_connected', 'kubejs:block/casings/industrial_encased_cogwheel_side_connected')
        .replaceTexture('gearbox', 'kubejs:block/casings/industrial_gearbox')
        .replaceTexture('encased_pipe', 'kubejs:block/casings/industrial_encased_pipe')
        .cogwheelCasing()
        .shaftCasing()
        .fluidCasing()
        .soundType('metal')
        .hardness(3)
        .resistance(6)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .mapColor('#FF5500')

    const stainlessCasingStats = global.materialStats.block('stainless_steel', 'casing')
    event.create('stainless_steel_casing', 'casing')
        .replaceTexture('block', 'kubejs:block/casings/stainless_steel_casing')
        .replaceTexture('connected', 'kubejs:block/casings/stainless_steel_casing_connected')
        .replaceTexture('encased_cogwheel_side', 'kubejs:block/casings/stainless_steel_encased_cogwheel_side')
        .replaceTexture('encased_cogwheel_side_connected', 'kubejs:block/casings/stainless_steel_encased_cogwheel_side_connected')
        .replaceTexture('gearbox', 'kubejs:block/casings/stainless_steel_gearbox')
        .replaceTexture('encased_pipe', 'kubejs:block/casings/stainless_steel_encased_pipe')
        .cogwheelCasing()
        .shaftCasing()
        .fluidCasing()
        .soundType('metal')
        .hardness(stainlessCasingStats.hardness)
        .resistance(stainlessCasingStats.resistance)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_iron_tool')
        .mapColor('#FF5500')

    for (const [material, texture] of [['industrial_iron', 'industrial'], ['stainless_steel', 'stainless_steel']]) {
        for (const type of ['gearbox', 'vertical_gearbox', 'six_way_gearbox']) {
            event
                .create(`${material}_${type}`, type)
                .replaceTexture('casing', `kubejs:block/casings/${texture}_casing`)
                .replaceTexture('gearbox', `kubejs:block/casings/${texture}_gearbox`)
        }
    }
})

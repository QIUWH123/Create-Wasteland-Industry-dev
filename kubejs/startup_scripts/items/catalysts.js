// priority: 8300

const chlorine = 0xe8ff40
const sulfur = 0xffe14a

const basedCatalysts = [
    ['cobalt_catalyst', 'cobalt', chlorine],
    ['sulfur_copper_catalyst', 'copper', sulfur],
    ['chlorine_copper_catalyst', 'copper', chlorine],
    ['iron_catalyst', 'iron', sulfur],
    ['nickel_catalyst', 'nickel', sulfur],
    ['platinum_catalyst', 'platinum', sulfur],
    ['silver_catalyst', 'silver', 0xd1fdff],
    ['zeolite_catalyst', 'clay', sulfur]
]

const coloredCatalysts = [
    ['phosphoric_acid_catalyst', 0x4a2c2a, 0xa8e6cf],
    ['dehydrogenation_catalyst', 0x1b3b22, 0xe9c46a],
    ['oxidation_catalyst', 0x3a2c2c, 0xa0d2db]
]

StartupEvents.registry('item', event => {
    basedCatalysts.forEach(([name, base, type]) => {
        event
            .create(name)
            .modelGenerator(model => {
                model.parent('minecraft:item/generated')
                model.texture('layer0', `kubejs:item/powders/${base}_powder`)
                model.texture('layer1', 'kubejs:item/catalyst')
            })
            .color(1, type)
    })
    coloredCatalysts.forEach(([name, baseColor, type]) => {
        event
            .create(name)
            .modelGenerator(model => {
                model.parent('minecraft:item/generated')
                model.texture('layer0', 'kubejs:item/powders/powder_middle')
                model.texture('layer1', 'kubejs:item/catalyst')
            })
            .color(0, baseColor)
            .color(1, type)
    })
})

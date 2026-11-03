ServerEvents.recipes(event => {

    const toolPatterns = {
        sword:     ['A', 'A', 'B'],
        axe:       ['AA', 'AB', ' B'],
        pickaxe:   ['AAA', ' B ', ' B '],
        shovel:    ['A', 'B', 'B'],
        hoe:       ['AA', ' B', ' B']
    }

    const armorPatterns = {
        helmet:     ['AAA', 'A A'],
        chestplate: ['A A', 'AAA', 'AAA'],
        leggings:   ['AAA', 'A A', 'A A'],
        boots:      ['A A', 'A A']
    }

    function addTools(material, outputPrefix) {
        for (let tool in toolPatterns) {
            if (toolPatterns.hasOwnProperty(tool)) {
                event.shaped(outputPrefix + '_' + tool, toolPatterns[tool], {
                    A: material,
                    B:'minecraft:stick'
                })
            }
        }
    }

    function addArmor(material, outputPrefix) {
        for (let piece in armorPatterns) {
            if (armorPatterns.hasOwnProperty(piece)) {
                event.shaped(outputPrefix + '_' + piece, armorPatterns[piece], {
                    A: material
                })
            }
        }
    }

    addTools('minecraft:cobblestone', 'minecraft:stone')

    addTools(sheet('rusted_iron'), 'kubejs:rusted_iron')

    addTools(sheet('iron'), 'minecraft:iron')
    addArmor(sheet('iron'), 'minecraft:iron')

    addTools(sheet('gold'), 'minecraft:golden')
    addArmor(sheet('gold'), 'minecraft:golden')

    addTools(sheet('bronze'), 'kubejs:bronze')
    addArmor(sheet('bronze'), 'kubejs:bronze')

    addTools(sheet('industrial_iron'), 'kubejs:industrial_iron')

    addTools(sheet('brass'), 'kubejs:brass')

    addTools(sheet('copper'), 'kubejs:copper')

    addTools(sheet('zinc'), 'kubejs:zinc')

    addTools(sheet('steel'), 'kubejs:steel')
    addArmor(sheet('steel'), 'kubejs:steel')

    addTools(sheet('stainless_steel'), 'kubejs:stainless_steel')
    addArmor(sheet('stainless_steel'), 'kubejs:stainless_steel')

})

ServerEvents.recipes(event => {

    event.shaped(
        'farmersdelight:iron_knife',
        [
            'A',
            'B'
        ],
        {
            A: sheet('iron'),
            B: 'minecraft:stick'
        }
    )

    event.shaped(
        'farmersdelight:golden_knife',
        [
            'A',
            'B'
        ],
        {
            A: sheet('gold'),
            B: 'minecraft:stick'
        }
    )

    event.shaped(
        'kubejs:small_hammer',
        [
            ' AB',
            ' CA',
            'C  '
        ],
        {
            A: ingot('iron'),
            B: nugget('iron'),
            C: 'minecraft:stick'
        }
    )

    event.shaped(
        'minecraft:shears',
        [
            ' A ',
            'CBA',
            ' C '
        ],
        {
            A: sheet('iron'),
            B: '#cwi:rubbers',
            C: 'minecraft:stick',
        }
    )

    event.shaped(
        'minecraft:bucket',
        [
            'A A',
            ' A '
        ],
        {
            A: sheet('iron'),
        }
    )

    event.shaped(
        'minecraft:stone_hammer',
        [
            'AAA',
            'ABA',
            ' B '
        ],
        {
            A: 'minecraft:cobblestone',
            B: 'minecraft:stick',
        }
    )

    event.shaped(
        'minecraft:rusted_iron_hammer',
        [
            'ABA',
            ' C ',
            ' C '
        ],
        {
            A: sheet('rusted_iron'),
            B: block('rusted_iron'),
            C: 'minecraft:stick',
        }
    )

    event.shaped(
        'minecraft:iron_hammer',
        [
            'ABA',
            ' C ',
            ' C '
        ],
        {
            A: sheet('iron'),
            B: block('iron'),
            C: 'minecraft:stick',
        }
    )

    event.shaped(
        'minecraft:brass_hammer',
        [
            'ABA',
            ' C ',
            ' C '
        ],
        {
            A: sheet('brass'),
            B: block('brass'),
            C: 'minecraft:stick',
        }
    )

    event.shaped(
        'minecraft:zinc_hammer',
        [
            'ABA',
            ' C ',
            ' C '
        ],
        {
            A: sheet('zinc'),
            B: block('zinc'),
            C: 'minecraft:stick',
        }
    )

    event.shaped(
        'minecraft:copper_hammer',
        [
            'ABA',
            ' C ',
            ' C '
        ],
        {
            A: sheet('copper'),
            B: block('copper'),
            C: 'minecraft:stick',
        }
    )

    event.shaped(
        'minecraft:steel_hammer',
        [
            'ABA',
            ' C ',
            ' C '
        ],
        {
            A: sheet('steel'),
            B: block('steel'),
            C: 'minecraft:stick',
        }
    )

    event.shaped(
        'minecraft:bronze_hammer',
        [
            'ABA',
            ' C ',
            ' C '
        ],
        {
            A: sheet('bronze'),
            B: block('bronze'),
            C: 'minecraft:stick',
        }
    )

    event.shaped(
        'minecraft:golden_hammer',
        [
            'ABA',
            ' C ',
            ' C '
        ],
        {
            A: sheet('gold'),
            B: block('gold'),
            C: 'minecraft:stick',
        }
    )

    event.shaped(
        'minecraft:netherite_hammer',
        [
            'ABA',
            ' C ',
            ' C '
        ],
        {
            A: sheet('netherite'),
            B: block('netherite'),
            C: 'minecraft:stick',
        }
    )
})

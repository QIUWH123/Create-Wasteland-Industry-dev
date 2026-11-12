// priority: 6696

ServerEvents.recipes(function (event) {
// Carbofusor Spirillum
    addFermentingRecipes(
        event,
        [
            'kubejs:powdered_carbofusor_spirillum',
            '2x kubejs:yeast_paste',
            '6x kubejs:coal_powder',
            '250x kubejs:syrup',
            '1000x kubejs:distilled_water'
        ],
        ['kubejs:carbofusor_spirillum'],
        3000,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [
            'kubejs:powdered_carbofusor_spirillum',
            '2x kubejs:yeast_paste',
            '6x kubejs:coal_powder',
            '2x minecraft:sugar',
            '1000x kubejs:distilled_water'
        ],
        ['kubejs:carbofusor_spirillum'],
        3000,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:carbofusor_spirillum', 'minecraft:coal', '100x minecraft:water'],
        ['50x tfmg:crude_oil', '100x kubejs:carbon_dioxide', 'kubejs:carbofusor_spirillum'],
        150,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['4x kubejs:peat', 'kubejs:carbofusor_spirillum'],
        [
            '2x kubejs:lignite_item',
            CreateItem.of(Item.of('kubejs:lignite_item'), 0.37),
            '50x kubejs:methane',
            'kubejs:carbofusor_spirillum'
        ],
        1200,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['4x kubejs:peat', 'minecraft:clay', 'kubejs:carbofusor_spirillum'],
        [
            '2x kubejs:lignite_item',
            CreateItem.of(Item.of('kubejs:lignite_item'), 0.75),
            '100x kubejs:humic_acid_slurry',
            'minecraft:clay',
            'kubejs:carbofusor_spirillum'
        ],
        1200,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['4x kubejs:peat', '4x minecraft:clay', 'kubejs:carbofusor_spirillum'],
        [
            '2x kubejs:lignite_item',
            CreateItem.of(Item.of('kubejs:lignite_item'), 0.75),
            '100x kubejs:humic_acid_slurry',
            'minecraft:clay',
            'kubejs:carbofusor_spirillum'
        ],
        1200,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['4x kubejs:lignite_item', 'kubejs:carbofusor_spirillum'],
        [
            '2x kubejs:bituminous_coal',
            CreateItem.of(Item.of('kubejs:bituminous_coal'), 0.75),
            'kubejs:carbofusor_spirillum'
        ],
        1200,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['4x kubejs:bituminous_coal', 'kubejs:carbofusor_spirillum'],
        [
            '2x minecraft:coal',
            CreateItem.of(Item.of('minecraft:coal'), 0.75),
            '100x kubejs:methane',
            'kubejs:carbofusor_spirillum'
        ],
        1800,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['5x kubejs:syngas', 'kubejs:carbofusor_spirillum', 'kubejs:iron_catalyst'],
        ['5x kubejs:methanol', 'kubejs:carbofusor_spirillum', 'kubejs:iron_catalyst'],
        12,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['5x kubejs:syngas', 'kubejs:carbofusor_spirillum', 'kubejs:sulfur_copper_catalyst', 'kubejs:nickel_catalyst'],
        [
            '5x kubejs:methanol',
            'kubejs:carbofusor_spirillum',
            'kubejs:sulfur_copper_catalyst',
            'kubejs:nickel_catalyst'
        ],
        6,
        'heated',
        ['basin', 'bulk']
    )
})

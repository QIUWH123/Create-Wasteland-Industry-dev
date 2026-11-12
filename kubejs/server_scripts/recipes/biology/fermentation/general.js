// priority: 6699

ServerEvents.recipes(function (event) {
    const buddingNamespace = Platform.isLoaded('cwi') ? 'cwi' : 'kubejs'

// General Recipes
    addFermentingRecipes(
        event,
        [
            'kubejs:raw_soil',
            'tfmg:nitrate_dust',
            'minecraft:bone_meal',
            '#cwi:basic_materials',
            '250x kubejs:distilled_water'
        ],
        ['minecraft:dirt'],
        600,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [
            'kubejs:raw_soil',
            '125x kubejs:nitrate_solution',
            'minecraft:bone_meal',
            '#cwi:basic_materials',
            '125x kubejs:distilled_water'
        ],
        ['minecraft:dirt'],
        600,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:raw_soil', '100x kubejs:nitrogen_fertilizer', '#cwi:basic_materials'],
        ['minecraft:dirt'],
        300,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['500x kubejs:raw_brine'],
        ['3x ratatouille:salt', 'biomancy:stone_powder'],
        300,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['500x kubejs:alkaline_brine'],
        ['2x ratatouille:salt', 'kubejs:soda_powder', 'biomancy:stone_powder'],
        300,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['500x minecraft:water'],
        [CreateItem.of(Item.of('ratatouille:salt'), 0.13), { id: 'biomancy:stone_powder', chance: 0.6 }],
        300,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(event, ['500x kubejs:steam'], ['150x kubejs:distilled_water'], 1200, undefined, [
        'basin',
        'bulk'
    ])

    addFermentingRecipes(
        event,
        ['ratatouille:compost_mass', '100x createdieselgenerators:plant_oil'],
        ['ratatouille:compost_residue', '50x ratatouille:bio_gas', '100x ratatouille:compost_tea'],
        2400,
        undefined,
        ['basin', 'bulk']
    )

// Bulk Only
    addFermentingRecipes(
        event,
        ['#minecraft:logs'],
        ['kubejs:charcoal_powder', '200x kubejs:wood_vinegar', '75x ratatouille:bio_gas'],
        1800,
        'heated',
        ['bulk']
    )

    addFermentingRecipes(
        event,
        ['createdieselgenerators:chip_wood_beam'],
        [
            'kubejs:dark_ash',
            CreateItem.of(Item.of('kubejs:dark_ash'), 0.5),
            '60x kubejs:wood_vinegar',
            '30x ratatouille:bio_gas'
        ],
        1200,
        'heated',
        ['bulk']
    )

    addFermentingRecipes(
        event,
        ['createdieselgenerators:chip_wood_block'],
        ['kubejs:dark_ash', '30x kubejs:wood_vinegar', '15x ratatouille:bio_gas'],
        900,
        'heated',
        ['bulk']
    )

// Lichen
    addFermentingRecipes(
        event,
        ['kubejs:soaked_depleted_dirt', 'minecraft:glow_lichen', '250x kubejs:distilled_water'],
        ['kubejs:raw_soil', 'minecraft:glow_lichen'],
        1500,
        undefined,
        ['basin', 'bulk']
    )
})

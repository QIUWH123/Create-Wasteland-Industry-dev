// priority: 6694

ServerEvents.recipes(function (event) {
    const buddingNamespace = Platform.isLoaded('cwi') ? 'cwi' : 'kubejs'

// Crystallum Coccus
    addFermentingRecipes(
        event,
        [
            '1000x kubejs:redstone_acid',
            '1000x kubejs:caustic_soda',
            'minecraft:budding_amethyst',
            'kubejs:crystallum_coccus'
        ],
        [`${buddingNamespace}:infected_budding_amethyst`],
        2400,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [
            '1000x kubejs:redstone_acid',
            '1000x kubejs:caustic_soda',
            'geode_plus:budding_nether_quartz',
            'kubejs:crystallum_coccus'
        ],
        [`${buddingNamespace}:infected_budding_quartz`],
        2400,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [Fluid.sizedIngredientOf('#cwi:water', 100), 'kubejs:amethyst_powder', 'kubejs:crystallum_coccus'],
        ['minecraft:amethyst_shard', 'kubejs:crystallum_coccus'],
        300,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [Fluid.sizedIngredientOf('#cwi:water', 100), 'kubejs:quartz_powder', 'kubejs:crystallum_coccus'],
        ['minecraft:quartz', 'kubejs:crystallum_coccus'],
        300,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [Fluid.sizedIngredientOf('#cwi:water', 100), 'kubejs:lapis_powder', 'kubejs:crystallum_coccus'],
        ['minecraft:lapis_lazuli', 'kubejs:crystallum_coccus'],
        300,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [Fluid.sizedIngredientOf('#cwi:water', 100), 'kubejs:sulfur_powder', 'kubejs:crystallum_coccus'],
        ['kubejs:sulfur_item', 'kubejs:crystallum_coccus'],
        300,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [Fluid.sizedIngredientOf('#cwi:water', 100), 'minecraft:redstone', 'kubejs:crystallum_coccus'],
        ['kubejs:redstone', 'kubejs:crystallum_coccus'],
        300,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [Fluid.sizedIngredientOf('#cwi:water', 100), 'kubejs:fluorite_powder', 'kubejs:crystallum_coccus'],
        ['kubejs:fluorite', 'kubejs:crystallum_coccus'],
        300,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [Fluid.sizedIngredientOf('#cwi:water', 100), 'kubejs:flint_powder', 'kubejs:crystallum_coccus'],
        ['minecraft:flint', 'kubejs:crystallum_coccus'],
        300,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [Fluid.sizedIngredientOf('#cwi:water', 100), 'kubejs:halite_powder', 'kubejs:crystallum_coccus'],
        ['kubejs:halite_item', 'kubejs:crystallum_coccus'],
        300,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['125x kubejs:raw_brine', 'kubejs:crystallum_coccus'],
        ['kubejs:halite_item', 'kubejs:crystallum_coccus'],
        300,
        undefined,
        ['basin', 'bulk']
    )
})

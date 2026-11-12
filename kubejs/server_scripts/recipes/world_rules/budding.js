// priority: 9095

// Budding Catalyst Settings

ServerEvents.recipes(event => {
    const recipeId = id => id.replace(':', '/')
    const hasFluid = id => Fluid.exists(id)

    const budding = [
        [
            'minecraft:budding_amethyst',
            1,
            [
                'minecraft:small_amethyst_bud',
                'minecraft:medium_amethyst_bud',
                'minecraft:large_amethyst_bud',
                'minecraft:amethyst_cluster'
            ]
        ],
        [
            'cwi:infected_budding_amethyst',
            2,
            [
                'minecraft:small_amethyst_bud',
                'minecraft:medium_amethyst_bud',
                'minecraft:large_amethyst_bud',
                'minecraft:amethyst_cluster'
            ]
        ],
        [
            'geode_plus:budding_nether_quartz',
            1,
            [
                'geode_plus:small_nether_quartz_bud',
                'geode_plus:medium_nether_quartz_bud',
                'geode_plus:large_nether_quartz_bud',
                'geode_plus:nether_quartz_crystal'
            ]
        ],
        [
            'cwi:infected_budding_quartz',
            2,
            [
                'geode_plus:small_nether_quartz_bud',
                'geode_plus:medium_nether_quartz_bud',
                'geode_plus:large_nether_quartz_bud',
                'geode_plus:nether_quartz_crystal'
            ]
        ]
    ]
    budding.forEach(([block, multiplier, stages]) => {
        if (!Item.exists(block) || stages.some(stage => !Item.exists(stage))) return
        for (const [fluid, amount, chance, attempts] of [
            ['minecraft:water', 200, 0.5, 1],
            ['minecraft:lava', 50, 0.75, 2],
            ['kubejs:caustic_soda', 50, 1, 3]
        ]) {
            if (!hasFluid(fluid)) continue
            event.recipes.cwi
                .budding_catalysis(block, `${amount}x ${fluid}`, stages)
                .chance(chance)
                .attempts(attempts * multiplier)
                .id(`cwi:world/budding/${recipeId(block)}/${recipeId(fluid)}`)
        }
    })
})

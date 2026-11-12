// priority: 7281

ServerEvents.recipes(event => {
    const hasBiomancy = Platform.isLoaded('biomancy')

// Crushing

    event.recipes.create.crushing(
        [
            CreateItem.of(Item.of('2x kubejs:darkslate_powder'), 0.75),
            CreateItem.of(Item.of('kubejs:darkslate_powder'), 0.57),
            CreateItem.of(Item.of('kubejs:dark_ash'), 0.27),
            CreateItem.of(Item.of('kubejs:acidolys_bacillus'), 0.83),
            CreateItem.of(Item.of('kubejs:acidolys_bacillus'), 0.73),
            CreateItem.of(Item.of('kubejs:dark_ash'), 0.58)
        ],
        'kubejs:acidified_darkslate'
    )
    const claySedimentOutputs = [
        CreateItem.of(Item.of('2x kubejs:claystone_powder'), 0.75),
        CreateItem.of(Item.of('kubejs:claystone_powder'), 0.57),
        CreateItem.of(Item.of('kubejs:ash'), 0.27),
        CreateItem.of(Item.of('kubejs:dry_carbofusor_spirillum'), 0.58),
        CreateItem.of(Item.of('kubejs:dry_putrelys_sporogenes'), 0.73)
    ]
    const drySedimentOutputs = [
        CreateItem.of(Item.of('2x kubejs:ash'), 0.75),
        CreateItem.of(Item.of('kubejs:ash'), 0.57),
        CreateItem.of(Item.of('kubejs:dust-covered_seeds'), 0.078),
        CreateItem.of(Item.of('kubejs:dry_fermento_mycetes'), 0.042)
    ]
    const wetSedimentOutputs = [
        CreateItem.of(Item.of('ratatouille:compost_mass'), 0.37),
        CreateItem.of(Item.of('kubejs:muddy_sugar_cane'), 0.13),
        CreateItem.of(Item.of('kubejs:muddy_bamboo'), 0.17),
        CreateItem.of(Item.of('kubejs:nitrofix_rhizobium'), 0.11)
    ]
    if (hasBiomancy) {
        claySedimentOutputs.push(CreateItem.of(Item.of('biomancy:bone_fragments'), 0.73))
        drySedimentOutputs.push(
            CreateItem.of(Item.of('biomancy:stone_powder'), 0.27),
            CreateItem.of(Item.of('biomancy:bone_fragments'), 0.43)
        )
        wetSedimentOutputs.push(
            CreateItem.of(Item.of('biomancy:stone_powder'), 0.57),
            CreateItem.of(Item.of('biomancy:bone_fragments'), 0.43)
        )
    }
    event.recipes.create.crushing(claySedimentOutputs, 'kubejs:claystone_biological_sediment')
    event.recipes.create.crushing(drySedimentOutputs, 'kubejs:dry_biological_sediment')
    event.recipes.create.crushing(wetSedimentOutputs, 'kubejs:wet_biological_sediment')
    event.recipes.create.crushing(
        [
            '2x kubejs:ash',
            CreateItem.of(Item.of('kubejs:ash'), 0.75),
            CreateItem.of(Item.of('kubejs:ash'), 0.37),
            CreateItem.of(Item.of('kubejs:ash'), 0.11)
        ],
        'kubejs:depleted_dirt'
    )
})

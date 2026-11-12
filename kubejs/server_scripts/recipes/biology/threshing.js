// priority: 7277

ServerEvents.recipes(event => {
// Threshing

    event.recipes.ratatouille
        .threshing(
            [
                '2x kubejs:ash',
                CreateItem.of(Item.of('kubejs:ash'), 0.5),
                CreateItem.of(Item.of('minersdelight:silverfish_eggs'), 0.09),
                CreateItem.of(Item.of('minersdelight:arthropod'), 0.03)
            ],
            ['kubejs:depleted_dirt']
        )
        .processingTime(100)

    event.recipes.ratatouille
        .threshing(
            ['2x rusticdelight:cotton_boll', CreateItem.of(Item.of('rusticdelight:cotton_boll'), 0.5)],
            ['minersdelight:gossypium']
        )
        .processingTime(100)
})

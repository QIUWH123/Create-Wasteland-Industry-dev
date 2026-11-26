// priority: 7279

ServerEvents.recipes(event => {
// Rubberworks Compressing

    event.recipes.rubberworksCompressing(
        [
            CreateItem.of(Item.of('kubejs:stone_powder'), 0.35),
            CreateItem.of(Item.of('kubejs:rhyolite_powder'), 0.13),
            CreateItem.of(Item.of('kubejs:diorite_powder'), 0.16),
            CreateItem.of(Item.of('kubejs:granite_powder'), 0.21)
        ],
        Fluid('100x minecraft:lava')
    )
    event.recipes.rubberworksCompressing(
        [CreateItem.of(Item.of('minecraft:sugar'), 0.57), CreateItem.of(Item.of('minecraft:sugar'), 0.21)],
        Fluid('100x create:honey')
    )
})

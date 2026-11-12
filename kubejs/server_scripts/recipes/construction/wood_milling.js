// priority: 7282

ServerEvents.recipes(event => {
    event.recipes.create.milling(
        ['3x createdieselgenerators:wood_chip', CreateItem.of(Item.of('createdieselgenerators:wood_chip'), 0.25)],
        'minecraft:bamboo'
    )
    event.recipes.create.milling(
        ['createdieselgenerators:wood_chip', CreateItem.of(Item.of('createdieselgenerators:wood_chip'), 0.5)],
        'minecraft:stick'
    )
    event.recipes.create.milling(
        ['2x createdieselgenerators:wood_chip', CreateItem.of(Item.of('createdieselgenerators:wood_chip'), 0.75)],
        'minecraft:dead_bush'
    )
})

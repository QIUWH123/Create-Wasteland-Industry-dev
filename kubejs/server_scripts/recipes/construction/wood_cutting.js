// priority: 9696

ServerEvents.recipes(event => {
// Cutting
    event.recipes.createdieselgenerators.wire_cutting('2x minecraft:stick', 'minecraft:dead_bush')
    event.recipes.createdieselgenerators.wire_cutting(
        CreateItem.of(Item.of('2x createdieselgenerators:wood_chip'), 0.75),
        'stick'
    )
})

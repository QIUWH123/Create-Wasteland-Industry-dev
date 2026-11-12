// priority: 7297

ServerEvents.recipes(event => {
    event.recipes.create.compacting('kubejs:rubber', 'kubejs:sticky_resin')
    event.recipes.create.compacting('kubejs:sticky_resin', '100x kubejs:molten_sticky_resin')
})

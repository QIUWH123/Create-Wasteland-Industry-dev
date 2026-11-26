// priority: 7293

ServerEvents.recipes(event => {
    event.recipes.create.mixing(Fluid('100x kubejs:molten_sticky_resin'), 'kubejs:sticky_resin').heated().processingTime(600)
})

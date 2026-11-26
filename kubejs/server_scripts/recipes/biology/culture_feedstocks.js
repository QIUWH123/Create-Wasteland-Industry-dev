// priority: 7286

ServerEvents.recipes(event => {
    event.recipes.create.mixing('minecraft:sugar', Fluid('100x create:honey')).heated()

    event.recipes.create
        .mixing('kubejs:yeast_paste', [
            '2x kubejs:fermento_mycetes',
            Fluid('50x createdieselgenerators:ethanol'),
            Fluid('250x kubejs:distilled_water')
        ])
        .heated()
})

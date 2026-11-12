// priority: 7286

ServerEvents.recipes(event => {
    event.recipes.create.mixing('minecraft:sugar', '100x create:honey').heated()

    event.recipes.create
        .mixing('kubejs:yeast_paste', [
            '2x kubejs:fermento_mycetes',
            '50x createdieselgenerators:ethanol',
            '250x kubejs:distilled_water'
        ])
        .heated()
})

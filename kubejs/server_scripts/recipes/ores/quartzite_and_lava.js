// priority: 7290

ServerEvents.recipes(event => {
    event.recipes.create
        .mixing('kubejs:carbon-sealed_quartzite_base', [
            'kubejs:lapped_quartzite_base',
            'kubejs:coal_powder',
            '100x #cwi:water'
        ])
        .heated()
        .processingTime(1200)

    event.recipes.create.mixing('100x minecraft:lava', '#cwi:cobbled_stones').superheated()
})

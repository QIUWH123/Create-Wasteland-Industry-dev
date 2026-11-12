// priority: 7287

ServerEvents.recipes(event => {
    event.recipes.create.mixing('3x minecraft:gunpowder', [
        '3x tfmg:nitrate_dust',
        '2x kubejs:sulfur_powder',
        'kubejs:charcoal_powder'
    ])
})

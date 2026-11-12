// priority: 7289

ServerEvents.recipes(event => {
    event.recipes.create.mixing('250x createaddition:bioethanol', [
        'minecraft:sugar',
        'createaddition:biomass',
        '250x kubejs:distilled_water'
    ])
    event.recipes.create.mixing('250x createaddition:bioethanol', [
        '125x kubejs:syrup',
        'createaddition:biomass',
        '125x kubejs:distilled_water'
    ])
    event.recipes.create.mixing('createaddition:biomass', ['createaddition:biomass_pellet', '50x minecraft:water'])
})

// priority: 7289

ServerEvents.recipes(event => {
    event.recipes.create.mixing(Fluid('250x createaddition:bioethanol'), [
        'minecraft:sugar',
        'createaddition:biomass',
        Fluid('250x kubejs:distilled_water')
    ])
    event.recipes.create.mixing(Fluid('250x createaddition:bioethanol'), [
        Fluid('125x kubejs:syrup'),
        'createaddition:biomass',
        Fluid('125x kubejs:distilled_water')
    ])
    event.recipes.create.mixing('createaddition:biomass', ['createaddition:biomass_pellet', Fluid('50x minecraft:water')])
})

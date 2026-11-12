// priority: 9094

// Drying Settings

ServerEvents.recipes(event => {
    event.recipes.cwi.drying('kubejs:pressed_wet_web', 'kubejs:wet_web', 0.02).id('cwi:world/drying/wet_web')
    event.recipes.cwi.drying('kubejs:dried_web', 'kubejs:pressed_wet_web', 0.1).id('cwi:world/drying/pressed_wet_web')
})

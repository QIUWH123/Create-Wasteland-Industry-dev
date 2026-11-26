// priority: 7898

ServerEvents.recipes(event => {
// Water Boiling

// Distilled-Water Boiling, Heated: H2O(l) -> H2O(g)
    event.recipes.createdieselgenerators
        .distillation([Fluid('250x kubejs:steam')], [Fluid('125x kubejs:distilled_water')])
        .processingTime(150)
        .heated()

// Distilled-Water Boiling, Superheated: H2O(l) -> H2O(g)
    event.recipes.createdieselgenerators
        .distillation([Fluid('250x kubejs:steam')], [Fluid('125x kubejs:distilled_water')])
        .processingTime(75)
        .superheated()

// Water Boiling, Heated: H2O(l) -> H2O(g)
    event.recipes.createdieselgenerators
        .distillation([Fluid('250x kubejs:steam')], [Fluid('125x minecraft:water')])
        .processingTime(200)
        .heated()

// Water Boiling, Superheated: H2O(l) -> H2O(g)
    event.recipes.createdieselgenerators
        .distillation([Fluid('250x kubejs:steam')], [Fluid('125x minecraft:water')])
        .processingTime(100)
        .superheated()

// Tower Physical Separation

// Tower Water Boiling: H2O(l) -> H2O(g)
    event.recipes.tfmg.distillation([Fluid('4000x kubejs:steam')], [Fluid('2000x minecraft:water')])

// Tower Distilled-Water Boiling: H2O(l) -> H2O(g)
    event.recipes.tfmg.distillation([Fluid('4000x kubejs:steam')], [Fluid('2000x kubejs:distilled_water')])
})

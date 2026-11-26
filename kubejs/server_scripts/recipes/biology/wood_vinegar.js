// priority: 7278

ServerEvents.recipes(event => {
// Distillation

    event.recipes.createdieselgenerators
        .distillation([Fluid('400x minecraft:water'), Fluid('100x kubejs:methanol')], [Fluid('500x kubejs:wood_vinegar')])
        .processingTime(200)
        .heated()
})

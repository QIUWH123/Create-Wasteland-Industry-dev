// priority: 7278

ServerEvents.recipes(event => {
// Distillation

    event.recipes.createdieselgenerators
        .distillation(['400x minecraft:water', '100x kubejs:methanol'], ['500x kubejs:wood_vinegar'])
        .processingTime(200)
        .heated()
})

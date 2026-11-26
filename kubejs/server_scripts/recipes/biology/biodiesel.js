// priority: 7292

ServerEvents.recipes(event => {
    event.recipes.create.mixing(Fluid('100x createdieselgenerators:biodiesel'), [
        Fluid('50x createdieselgenerators:ethanol'),
        Fluid('50x createdieselgenerators:plant_oil')
    ])
})

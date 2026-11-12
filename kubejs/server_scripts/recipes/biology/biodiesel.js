// priority: 7292

ServerEvents.recipes(event => {
    event.recipes.create.mixing('100x createdieselgenerators:biodiesel', [
        '50x createdieselgenerators:ethanol',
        '50x createdieselgenerators:plant_oil'
    ])
})

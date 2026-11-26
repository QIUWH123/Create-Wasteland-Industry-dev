// priority: 7291

ServerEvents.recipes(event => {
    event.recipes.create.mixing('minecraft:bamboo', ['kubejs:muddy_bamboo', Fluid('500x #cwi:water')])
    event.recipes.create.mixing('minecraft:sugar_cane', ['kubejs:muddy_sugar_cane', Fluid('500x #cwi:water')])
    event.recipes.create
        .mixing('createaddition:biomass', ['#createaddition:plants', Fluid('100x createdieselgenerators:plant_oil')])
        .heated()
    event.recipes.create
        .mixing('createaddition:biomass', ['#minecraft:saplings', Fluid('100x createdieselgenerators:plant_oil')])
        .heated()
    event.recipes.create
        .mixing('createaddition:biomass', ['#minecraft:flowers', Fluid('100x createdieselgenerators:plant_oil')])
        .heated()
    event.recipes.create
        .mixing('createaddition:biomass', ['#minecraft:leaves', Fluid('100x createdieselgenerators:plant_oil')])
        .heated()
    event.recipes.create
        .mixing('2x createaddition:biomass', [Ingredient.of('#c:crops'), Fluid('100x createdieselgenerators:plant_oil')])
        .heated()
    event.recipes.create
        .mixing('2x createaddition:biomass', ['#createaddition:plant_foods', Fluid('100x createdieselgenerators:plant_oil')])
        .heated()
})

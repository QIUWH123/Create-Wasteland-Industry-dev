// priority: 7291

ServerEvents.recipes(event => {
    event.recipes.create.mixing('minecraft:bamboo', ['kubejs:muddy_bamboo', '500x #cwi:water'])
    event.recipes.create.mixing('minecraft:sugar_cane', ['kubejs:muddy_sugar_cane', '500x #cwi:water'])
    event.recipes.create
        .mixing('createaddition:biomass', ['#createaddition:plants', '100x createdieselgenerators:plant_oil'])
        .heated()
    event.recipes.create
        .mixing('createaddition:biomass', ['#minecraft:saplings', '100x createdieselgenerators:plant_oil'])
        .heated()
    event.recipes.create
        .mixing('createaddition:biomass', ['#minecraft:flowers', '100x createdieselgenerators:plant_oil'])
        .heated()
    event.recipes.create
        .mixing('createaddition:biomass', ['#minecraft:leaves', '100x createdieselgenerators:plant_oil'])
        .heated()
    event.recipes.create
        .mixing('2x createaddition:biomass', [Ingredient.of('#c:crops'), '100x createdieselgenerators:plant_oil'])
        .heated()
    event.recipes.create
        .mixing('2x createaddition:biomass', ['#createaddition:plant_foods', '100x createdieselgenerators:plant_oil'])
        .heated()
})

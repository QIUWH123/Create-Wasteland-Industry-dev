// priority: 9691

ServerEvents.recipes(event => {
// Liquid Burning
    event.recipes.createaddition
        .liquid_burning('1x kubejs:gasoline', 48, true)
        .id('createaddition:kjs/9gtjxwxf7vjdfkn1rfjqdiex2')
    event.recipes.createaddition
        .liquid_burning('1x kubejs:diesel', 32, true)
        .id('createaddition:kjs/13vvbuh0xwaudz8bndd6im70f')
    event.recipes.createaddition
        .liquid_burning('1x kubejs:kerosene', 32, false)
        .id('createaddition:kjs/3dgbz6m9b14goerwaj9r5tuib')
    event.recipes.createaddition
        .liquid_burning('1x kubejs:methane', 16, false)
        .id('createaddition:kjs/5eddm1fsvcrvm36commt0aiqm')
    event.recipes.createaddition
        .liquid_burning('1x createdieselgenerators:plant_oil', 4, false)
        .id('createaddition:kjs/7n1zff564wb322l0nsgz11blt')
})

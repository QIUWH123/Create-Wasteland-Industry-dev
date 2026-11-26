// priority: 8194

ServerEvents.recipes(event => {
// Coking

    event.recipes.tfmg
        .coking(
            ['kubejs:dark_ash', '50x kubejs:creosote', '5x kubejs:carbon_dioxide'],
            'createdieselgenerators:chip_wood_block'
        )
        .processingTime(300)

    event.recipes.tfmg
        .coking(
            ['minecraft:charcoal', '100x kubejs:creosote', '20x kubejs:carbon_dioxide'],
            '#minecraft:logs_that_burn'
        )
        .processingTime(600)

    event.recipes.tfmg
        .coking(
            ['tfmg:coal_coke', '25x kubejs:creosote', '30x kubejs:carbon_dioxide'],
            'minecraft:coal'
        )
        .processingTime(900)
})

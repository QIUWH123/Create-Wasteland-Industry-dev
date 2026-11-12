// priority: 6695

ServerEvents.recipes(function (event) {
// Nitrofix Rhizobium
    addFermentingRecipes(
        event,
        ['4x minecraft:water', 'kubejs:nitrofix_rhizobium'],
        ['1x kubejs:ammonia_solution', 'kubejs:nitrofix_rhizobium'],
        180,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['6x minecraft:water', '1x kubejs:syrup', 'kubejs:nitrofix_rhizobium'],
        ['3x kubejs:ammonia_solution', '1x kubejs:carbon_dioxide', 'kubejs:nitrofix_rhizobium'],
        60,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['1x kubejs:ammonia_solution', 'kubejs:nitrofix_rhizobium'],
        ['1x kubejs:nitrate_solution', 'kubejs:nitrofix_rhizobium'],
        20,
        undefined,
        ['basin', 'bulk']
    )
})

// priority: 6692

ServerEvents.recipes(function (event) {
// Vulcan Thermus
    addFermentingRecipes(
        event,
        ['kubejs:vulcan_thermus', '10x createdieselgenerators:ethanol', '10x kubejs:oxygen'],
        ['10x kubejs:acetic_acid', '10x minecraft:water', 'kubejs:vulcan_thermus'],
        5,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['minecraft:charcoal', '100x minecraft:water', 'kubejs:vulcan_thermus'],
        ['100x kubejs:syngas', 'kubejs:vulcan_thermus'],
        400,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:charcoal_powder', '100x minecraft:water', 'kubejs:vulcan_thermus'],
        ['100x kubejs:syngas', 'kubejs:vulcan_thermus'],
        300,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:sulfur_powder', '100x kubejs:oxygen', 'kubejs:vulcan_thermus'],
        ['100x kubejs:sulfur_dioxide', 'kubejs:vulcan_thermus'],
        200,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['100x kubejs:hydrogen_sulfide', '150x kubejs:oxygen', 'kubejs:vulcan_thermus'],
        ['100x kubejs:sulfur_dioxide', '100x minecraft:water', 'kubejs:vulcan_thermus'],
        150,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['500x kubejs:raw_brine', 'kubejs:vulcan_thermus'],
        ['4x ratatouille:salt', '500x minecraft:water', 'kubejs:vulcan_thermus'],
        200,
        'heated',
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['500x kubejs:alkaline_brine', 'kubejs:vulcan_thermus'],
        ['3x ratatouille:salt', 'kubejs:soda_powder', '500x minecraft:water', 'kubejs:vulcan_thermus'],
        200,
        'heated',
        ['basin', 'bulk']
    )
})

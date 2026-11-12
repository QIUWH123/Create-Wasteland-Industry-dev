// priority: 6698

ServerEvents.recipes(function (event) {
// Fermento Mycetes
    addFermentingRecipes(
        event,
        [
            'kubejs:powdered_fermento_mycetes',
            '3x #createdieselgenerators:fermentable',
            '250x kubejs:syrup',
            '1000x kubejs:distilled_water'
        ],
        ['kubejs:fermento_mycetes'],
        1000,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [
            'kubejs:powdered_fermento_mycetes',
            '3x #createdieselgenerators:fermentable',
            '2x minecraft:sugar',
            '1000x kubejs:distilled_water'
        ],
        ['kubejs:fermento_mycetes'],
        1000,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['#createdieselgenerators:fermentable', 'kubejs:fermento_mycetes', '500x kubejs:distilled_water'],
        ['500x createdieselgenerators:ethanol', 'kubejs:fermento_mycetes'],
        600,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['1x kubejs:syrup', 'kubejs:fermento_mycetes', '5x kubejs:distilled_water'],
        ['5x createdieselgenerators:ethanol', 'kubejs:fermento_mycetes'],
        4,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:fermento_mycetes', '10x createdieselgenerators:ethanol'],
        ['10x kubejs:acetic_acid', '2x minecraft:water', 'kubejs:fermento_mycetes'],
        50,
        undefined,
        ['basin', 'bulk']
    )
})

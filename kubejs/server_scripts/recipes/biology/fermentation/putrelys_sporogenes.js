// priority: 6693

ServerEvents.recipes(function (event) {
// Putrelys Sporogenes
    addFermentingRecipes(
        event,
        [
            'kubejs:powdered_putrelys_sporogenes',
            '2x kubejs:yeast_paste',
            '3x ratatouille:compost_residue',
            '250x kubejs:syrup',
            '1000x kubejs:distilled_water'
        ],
        ['kubejs:putrelys_sporogenes'],
        3000,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        [
            'kubejs:powdered_putrelys_sporogenes',
            '2x kubejs:yeast_paste',
            '3x ratatouille:compost_residue',
            '2x minecraft:sugar',
            '1000x kubejs:distilled_water'
        ],
        ['kubejs:putrelys_sporogenes'],
        3000,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['ratatouille:compost_mass', '100x createdieselgenerators:plant_oil', 'kubejs:putrelys_sporogenes'],
        [
            'ratatouille:compost_residue',
            '50x ratatouille:bio_gas',
            '100x ratatouille:compost_tea',
            'kubejs:putrelys_sporogenes'
        ],
        600,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['ratatouille:compost_residue', 'kubejs:putrelys_sporogenes'],
        ['kubejs:peat', '25x ratatouille:bio_gas', 'kubejs:putrelys_sporogenes'],
        1200,
        undefined,
        ['basin', 'bulk']
    )
})

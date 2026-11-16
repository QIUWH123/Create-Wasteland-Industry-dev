// priority: 9699

ServerEvents.recipes(event => {
// Deploying
    event.recipes.create.deploying('create:schedule', ['minecraft:paper', 'create:sturdy_sheet'])
    event.recipes.create.deploying('vintageimprovements:recipe_card', [
        'minecraft:paper',
        Ingredient.of('#cwi:leathers')
    ])
})

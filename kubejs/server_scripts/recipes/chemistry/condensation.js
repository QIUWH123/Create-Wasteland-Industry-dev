// priority: 7895

ServerEvents.recipes(event => {
// Vat Processes And Reactions

// Steam Condensation: H2O(g) -> H2O(l)
    event.recipes.tfmg
        .vat_machine_recipe(['500x kubejs:distilled_water'], ['1000x kubejs:steam'], 400)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Steam Condensation With Blue Ice: H2O(g) -> H2O(l)
// Blue Ice To Ice Is A Cooling Item Conversion
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:distilled_water', 'minecraft:ice'],
            ['1000x kubejs:steam', 'minecraft:blue_ice'],
            150
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
})

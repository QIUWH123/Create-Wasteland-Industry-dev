// priority: 7895

ServerEvents.recipes(event => {
// Vat Processes And Reactions

// Steam Condensation: H2O(g) -> H2O(l)
    event.recipes.tfmg
        .vat_machine_recipe([Fluid('500x kubejs:distilled_water')], [Fluid('1000x kubejs:steam')])
        .processingTime(400)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])

// Steam Condensation With Blue Ice: H2O(g) -> H2O(l)
// Blue Ice To Ice Is A Cooling Item Conversion
    event.recipes.tfmg
        .vat_machine_recipe(
            [Fluid('500x kubejs:distilled_water'), 'minecraft:ice'],
            [Fluid('1000x kubejs:steam'), 'minecraft:blue_ice']
        )
        .processingTime(150)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
})

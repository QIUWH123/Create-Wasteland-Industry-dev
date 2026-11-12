// priority: 7894

ServerEvents.recipes(event => {
// Natural Gas CO2 Scrubbing: CO2 + 2 NaOH -> Na2CO3 + H2O
// Pack Feed Model Contains 10 Mol Percent CO2, The Remaining Gas Passes Through
// Caustic Soda Uses 1 mB Per Mol Of NaOH, With Carrier Water Implicit
// Sodium Carbonate Solution Uses 1 mB Per Mol Of Na2CO3, With Carrier Water Implicit
    event.recipes.tfmg
        .vat_machine_recipe(
            ['900x kubejs:purified_natural_gas', '50x kubejs:sodium_carbonate_solution', '50x kubejs:distilled_water'],
            ['1000x kubejs:natural_gas', '100x kubejs:caustic_soda'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
        .id('cwi:vat_machine_recipe/natural_gas_scrubbing')

// Natural-Gas Liquefaction: Purified Natural Gas(g) -> Condensed Natural Gas(l)
// Mixture Phase Change, Blue Ice Represents Fictional Cryogenic Cooling
    event.recipes.tfmg
        .vat_machine_recipe(
            ['250x kubejs:condensed_natural_gas', 'minecraft:ice'],
            ['minecraft:blue_ice', '500x kubejs:purified_natural_gas'],
            100
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
})

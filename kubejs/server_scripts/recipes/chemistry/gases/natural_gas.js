// priority: 7894

ServerEvents.recipes(event => {
// Natural Gas CO2 Scrubbing: CO2 + 2 NaOH -> Na2CO3 + H2O
// Pack Feed Model Contains 10 Mol Percent CO2, The Remaining Gas Passes Through
// Caustic Soda Uses 1 mB Per Mol Of NaOH, With Carrier Water Implicit
// Sodium Carbonate Solution Uses 1 mB Per Mol Of Na2CO3, With Carrier Water Implicit
    event.recipes.tfmg
        .vat_machine_recipe(
            [Fluid('900x kubejs:purified_natural_gas'), Fluid('50x kubejs:sodium_carbonate_solution'), Fluid('50x kubejs:distilled_water')],
            [Fluid('1000x kubejs:natural_gas'), Fluid('100x kubejs:caustic_soda')]
        )
        .processingTime(200)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .id('cwi:vat_machine_recipe/natural_gas_scrubbing')

// Natural-Gas Liquefaction: Purified Natural Gas(g) -> Condensed Natural Gas(l)
// Mixture Phase Change, Blue Ice Represents Fictional Cryogenic Cooling
    event.recipes.tfmg
        .vat_machine_recipe(
            [Fluid('250x kubejs:condensed_natural_gas'), 'minecraft:ice'],
            ['minecraft:blue_ice', Fluid('500x kubejs:purified_natural_gas')]
        )
        .processingTime(100)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
})

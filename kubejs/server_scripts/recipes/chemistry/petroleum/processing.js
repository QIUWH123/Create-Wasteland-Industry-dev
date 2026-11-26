// priority: 7892

ServerEvents.recipes(event => {
// Kerosene/Diesel Processing To Paraffin And Dewaxed Oil: Kerosene + Diesel -> Paraffin Oil + Dewaxed Oil
// Mixture Processing, Feed And Product Compositions Are Unspecified
    event.recipes.tfmg
        .vat_machine_recipe(
            ['150x kubejs:paraffin_oil', '300x kubejs:dewaxed_oil', 'kubejs:zeolite_catalyst'],
            ['200x kubejs:kerosene', '250x kubejs:diesel', 'kubejs:zeolite_catalyst']
        )
        .processingTime(200)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')

// Wax-Oil Catalytic Cracking: Wax Oil -> FCC Effluent
// Mixture Cracking, No Unique Balanced Molecular Equation
    event.recipes.tfmg
        .vat_machine_recipe(
            ['2000x kubejs:fcc_effluent', 'kubejs:zeolite_catalyst'],
            ['1000x kubejs:wax_oil', 'kubejs:zeolite_catalyst']
        )
        .processingTime(240)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(2)

// Residual-Oil Visbreaking: Residual Oil -> Visbreaker Effluent
// Mixture Thermal Cracking, No Unique Balanced Molecular Equation
    event.recipes.tfmg
        .vat_machine_recipe(['2000x kubejs:visbreaker_effluent'], ['2000x kubejs:residual_oil'])
        .processingTime(200)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(2)

// Naphtha Catalytic Reforming: Naphtha -> Reformate + H2 + Coke Oil Cut
// Mixture Reforming, No Unique Balanced Molecular Equation
    event.recipes.tfmg
        .vat_machine_recipe(
            ['925x kubejs:reformate', '50x kubejs:hydrogen', '50x kubejs:coke_oil', 'kubejs:platinum_catalyst'],
            ['1000x kubejs:naphtha', 'kubejs:platinum_catalyst']
        )
        .processingTime(350)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(3)

// Aromatic Extraction: Reformate -> Aromatic Extract + Raffinate
// Physical Solvent Extraction, Ethylene Glycol Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            ['600x kubejs:aromatic_mix', '325x kubejs:raffinate', '100x kubejs:ethylene_glycol'],
            ['925x kubejs:reformate', '100x kubejs:ethylene_glycol']
        )
        .processingTime(150)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')

// Naphtha Steam Cracking: Naphtha -> Cracked Naphtha
// Mixture Steam Cracking, Steam Is Returned As Diluent
    event.recipes.tfmg
        .vat_machine_recipe(
            ['1000x kubejs:cracked_naphtha', '200x kubejs:steam'],
            ['500x kubejs:naphtha', '200x kubejs:steam']
        )
        .processingTime(180)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(3)

// Cracked-Naphtha Condensation: Cracked Naphtha(g) -> Condensed Cracked Naphtha(l)
// Mixture Phase Change, Blue Ice To Ice Is A Cooling Conversion
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:condensed_cracked_naphtha', 'minecraft:ice'],
            ['minecraft:blue_ice', '1000x kubejs:cracked_naphtha']
        )
        .processingTime(100)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
})

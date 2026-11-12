// priority: 7892

ServerEvents.recipes(event => {
// Kerosene/Diesel Processing To Paraffin And Dewaxed Oil: Kerosene + Diesel -> Paraffin Oil + Dewaxed Oil
// Mixture Processing, Feed And Product Compositions Are Unspecified
    event.recipes.tfmg
        .vat_machine_recipe(
            ['150x kubejs:paraffin_oil', '300x kubejs:dewaxed_oil', 'kubejs:zeolite_catalyst'],
            ['200x kubejs:kerosene', '250x kubejs:diesel', 'kubejs:zeolite_catalyst'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])

// Wax-Oil Catalytic Cracking: Wax Oil -> FCC Effluent
// Mixture Cracking, No Unique Balanced Molecular Equation
    event.recipes.tfmg
        .vat_machine_recipe(
            ['2000x kubejs:fcc_effluent', 'kubejs:zeolite_catalyst'],
            ['1000x kubejs:wax_oil', 'kubejs:zeolite_catalyst'],
            240
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Residual-Oil Visbreaking: Residual Oil -> Visbreaker Effluent
// Mixture Thermal Cracking, No Unique Balanced Molecular Equation
    event.recipes.tfmg
        .vat_machine_recipe(['2000x kubejs:visbreaker_effluent'], ['2000x kubejs:residual_oil'], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Naphtha Catalytic Reforming: Naphtha -> Reformate + H2 + Coke Oil Cut
// Mixture Reforming, No Unique Balanced Molecular Equation
    event.recipes.tfmg
        .vat_machine_recipe(
            ['925x kubejs:reformate', '50x kubejs:hydrogen', '50x kubejs:coke_oil', 'kubejs:platinum_catalyst'],
            ['1000x kubejs:naphtha', 'kubejs:platinum_catalyst'],
            350
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Aromatic Extraction: Reformate -> Aromatic Extract + Raffinate
// Physical Solvent Extraction, Ethylene Glycol Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            ['600x kubejs:aromatic_mix', '325x kubejs:raffinate', '100x kubejs:ethylene_glycol'],
            ['925x kubejs:reformate', '100x kubejs:ethylene_glycol'],
            150
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])

// Naphtha Steam Cracking: Naphtha -> Cracked Naphtha
// Mixture Steam Cracking, Steam Is Returned As Diluent
    event.recipes.tfmg
        .vat_machine_recipe(
            ['1000x kubejs:cracked_naphtha', '200x kubejs:steam'],
            ['500x kubejs:naphtha', '200x kubejs:steam'],
            180
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Cracked-Naphtha Condensation: Cracked Naphtha(g) -> Condensed Cracked Naphtha(l)
// Mixture Phase Change, Blue Ice To Ice Is A Cooling Conversion
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:condensed_cracked_naphtha', 'minecraft:ice'],
            ['minecraft:blue_ice', '1000x kubejs:cracked_naphtha'],
            100
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
})

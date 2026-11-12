// priority: 7889

ServerEvents.recipes(event => {
// Byproduct Chemical Processing

// Slurry-Oil Coking: Slurry Oil -> Coke + Diesel + Naphtha + Cracked Gas
// Mixture Coking, Feed Composition Is Unspecified
    event.recipes.tfmg
        .vat_machine_recipe(
            ['tfmg:coal_coke_dust', '125x kubejs:diesel', '125x kubejs:naphtha', '250x kubejs:cracked_gas'],
            ['500x kubejs:slurry_oil'],
            300
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Visbreaker-Residue Coking: Visbreaker Residue -> Coke + Diesel + Naphtha + Cracked Gas
// Mixture Coking, Feed Composition Is Unspecified
    event.recipes.tfmg
        .vat_machine_recipe(
            ['tfmg:coal_coke_dust', '125x kubejs:diesel', '125x kubejs:naphtha', '250x kubejs:cracked_gas'],
            ['500x kubejs:visbreaker_residue'],
            280
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Pyrolysis Gasoline Hydrogen Treatment And Aromatic Recovery: Pyrolysis Gasoline + H2 -> Benzene + Toluene + Xylenes + Raffinate
// Combined Hydrogen Treatment And Separation, No Unique Molecular Equation
    event.recipes.tfmg
        .vat_machine_recipe(
            [
                '150x kubejs:benzene',
                '100x kubejs:toluene',
                '100x kubejs:xylene',
                '150x kubejs:raffinate',
                'kubejs:nickel_catalyst'
            ],
            ['450x kubejs:pyrolysis_gasoline', '100x kubejs:hydrogen', 'kubejs:nickel_catalyst'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Ethane Steam Cracking: C2H6 -> C2H4 + H2
// Steam Is Returned As Diluent
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:ethylene', '500x kubejs:hydrogen', '100x kubejs:steam'],
            ['500x kubejs:ethane', '100x kubejs:steam'],
            120
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Toluene Hydrodealkylation: C7H8 + H2 -> C6H6 + CH4
// All Four Reacting Fluids Are Registered Gases And Use Equal Mole Quantities
    event.recipes.tfmg
        .vat_machine_recipe(
            ['200x kubejs:benzene', '200x kubejs:methane', 'kubejs:dehydrogenation_catalyst'],
            ['200x kubejs:toluene', '200x kubejs:hydrogen', 'kubejs:dehydrogenation_catalyst'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Propane Dehydrogenation: C3H8 -> C3H6 + H2
// Dehydrogenation Catalyst Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:propylene', '500x kubejs:hydrogen', 'kubejs:dehydrogenation_catalyst'],
            ['500x kubejs:propane', 'kubejs:dehydrogenation_catalyst'],
            250
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Diesel Hydrogen Processing: Diesel + H2 -> Aromatic Solvent + Naphtha
// Mixture Hydrogen Processing, No Unique Balanced Molecular Equation
    event.recipes.tfmg
        .vat_machine_recipe(
            ['300x kubejs:aromatic_solvent', '100x kubejs:naphtha', 'kubejs:nickel_catalyst'],
            ['500x kubejs:diesel', '200x kubejs:hydrogen', 'kubejs:nickel_catalyst'],
            220
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)
})

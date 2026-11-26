// priority: 7889

ServerEvents.recipes(event => {
// Byproduct Chemical Processing

// Slurry-Oil Coking: Slurry Oil -> Coke + Diesel + Naphtha + Cracked Gas
// Mixture Coking, Feed Composition Is Unspecified
    event.recipes.tfmg
        .vat_machine_recipe(
            ['tfmg:coal_coke_dust', Fluid('125x kubejs:diesel'), Fluid('125x kubejs:naphtha'), Fluid('250x kubejs:cracked_gas')],
            [Fluid('500x kubejs:slurry_oil')]
        )
        .processingTime(300)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(3)

// Visbreaker-Residue Coking: Visbreaker Residue -> Coke + Diesel + Naphtha + Cracked Gas
// Mixture Coking, Feed Composition Is Unspecified
    event.recipes.tfmg
        .vat_machine_recipe(
            ['tfmg:coal_coke_dust', Fluid('125x kubejs:diesel'), Fluid('125x kubejs:naphtha'), Fluid('250x kubejs:cracked_gas')],
            [Fluid('500x kubejs:visbreaker_residue')]
        )
        .processingTime(280)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(3)

// Pyrolysis Gasoline Hydrogen Treatment And Aromatic Recovery: Pyrolysis Gasoline + H2 -> Benzene + Toluene + Xylenes + Raffinate
// Combined Hydrogen Treatment And Separation, No Unique Molecular Equation
    event.recipes.tfmg
        .vat_machine_recipe(
            [
                Fluid('150x kubejs:benzene'),
                Fluid('100x kubejs:toluene'),
                Fluid('100x kubejs:xylene'),
                Fluid('150x kubejs:raffinate'),
                'kubejs:nickel_catalyst'
            ],
            [Fluid('450x kubejs:pyrolysis_gasoline'), Fluid('100x kubejs:hydrogen'), 'kubejs:nickel_catalyst']
        )
        .processingTime(200)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(2)

// Ethane Steam Cracking: C2H6 -> C2H4 + H2
// Steam Is Returned As Diluent
    event.recipes.tfmg
        .vat_machine_recipe(
            [Fluid('500x kubejs:ethylene'), Fluid('500x kubejs:hydrogen'), Fluid('100x kubejs:steam')],
            [Fluid('500x kubejs:ethane'), Fluid('100x kubejs:steam')]
        )
        .processingTime(120)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(3)

// Toluene Hydrodealkylation: C7H8 + H2 -> C6H6 + CH4
// All Four Reacting Fluids Are Registered Gases And Use Equal Mole Quantities
    event.recipes.tfmg
        .vat_machine_recipe(
            [Fluid('200x kubejs:benzene'), Fluid('200x kubejs:methane'), 'kubejs:dehydrogenation_catalyst'],
            [Fluid('200x kubejs:toluene'), Fluid('200x kubejs:hydrogen'), 'kubejs:dehydrogenation_catalyst']
        )
        .processingTime(200)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(3)

// Propane Dehydrogenation: C3H8 -> C3H6 + H2
// Dehydrogenation Catalyst Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            [Fluid('500x kubejs:propylene'), Fluid('500x kubejs:hydrogen'), 'kubejs:dehydrogenation_catalyst'],
            [Fluid('500x kubejs:propane'), 'kubejs:dehydrogenation_catalyst']
        )
        .processingTime(250)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(3)

// Diesel Hydrogen Processing: Diesel + H2 -> Aromatic Solvent + Naphtha
// Mixture Hydrogen Processing, No Unique Balanced Molecular Equation
    event.recipes.tfmg
        .vat_machine_recipe(
            [Fluid('300x kubejs:aromatic_solvent'), Fluid('100x kubejs:naphtha'), 'kubejs:nickel_catalyst'],
            [Fluid('500x kubejs:diesel'), Fluid('200x kubejs:hydrogen'), 'kubejs:nickel_catalyst']
        )
        .processingTime(220)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
        .machines('tfmg:mixer')
        .heatLevel(2)
})

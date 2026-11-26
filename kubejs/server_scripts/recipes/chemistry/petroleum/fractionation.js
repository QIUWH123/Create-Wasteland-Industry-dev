// priority: 7896

ServerEvents.recipes(event => {
// Crude-Oil Fractionation: Crude Oil -> Residual Oil + Wax Oil + Diesel + Kerosene + Naphtha
// Physical Separation, Petroleum Fractions Have No Single Formula
    event.recipes.tfmg.distillation(
        [
            Fluid('950x kubejs:residual_oil'),
            Fluid('500x kubejs:wax_oil'),
            Fluid('250x kubejs:diesel'),
            Fluid('200x kubejs:kerosene'),
            Fluid('100x kubejs:naphtha')
        ],
        [Fluid('2000x tfmg:crude_oil')]
    )

// FCC-Effluent Fractionation: FCC Effluent -> Slurry Oil + Diesel + Gasoline + LPG + Propylene + Dry Gas
// Physical Separation, Petroleum Fractions Have No Single Formula
    event.recipes.tfmg.distillation(
        [
            Fluid('700x kubejs:slurry_oil'),
            Fluid('350x kubejs:diesel'),
            Fluid('700x kubejs:gasoline'),
            Fluid('150x kubejs:lpg'),
            Fluid('100x kubejs:propylene'),
            Fluid('250x kubejs:dry_gas')
        ],
        [Fluid('2000x kubejs:fcc_effluent')]
    )

// Visbreaker-Effluent Fractionation: Visbreaker Effluent -> Visbreaker Residue + Heavy Fuel Oil + Diesel + Naphtha + Cracked Gas
// Physical Separation, Petroleum Fractions Have No Single Formula
    event.recipes.tfmg.distillation(
        [
            Fluid('1600x kubejs:visbreaker_residue'),
            Fluid('50x kubejs:heavy_fuel_oil'),
            Fluid('200x kubejs:diesel'),
            Fluid('100x kubejs:naphtha'),
            Fluid('100x kubejs:cracked_gas')
        ],
        [Fluid('2000x kubejs:visbreaker_effluent')]
    )

// Cracked Naphtha Fractionation: Condensed Cracked Naphtha -> Pyrolysis Gasoline + C3H8 + C3H6 + C2H6 + C2H4
// Physical Separation, Feed And Pyrolysis Gasoline Are Mixtures
    event.recipes.tfmg.distillation(
        [
            Fluid('250x kubejs:pyrolysis_gasoline'),
            Fluid('50x kubejs:propane'),
            Fluid('100x kubejs:propylene'),
            Fluid('100x kubejs:ethane'),
            Fluid('250x kubejs:ethylene')
        ],
        [Fluid('500x kubejs:condensed_cracked_naphtha')]
    )

// Aromatic Mixture Separation: Aromatic Mixture -> C8H10 (Xylenes) + C7H8 (Toluene) + C6H6 (Benzene)
// Physical Separation Preserves 600 Mol: 200 Mol Of Each Aromatic Gas
    event.recipes.tfmg.distillation(
        [Fluid('400x kubejs:xylene'), Fluid('400x kubejs:toluene'), Fluid('400x kubejs:benzene')],
        [Fluid('600x kubejs:aromatic_mix')]
    )

// Xylene Isomer Separation: Mixed C8H10 -> Separated o-C8H10 + m-C8H10 + p-C8H10 Fractions
// Combined Isomer Separation Preserves 200 Mol Across Registered Gas And Liquid Forms
    event.recipes.tfmg.distillation(
        [Fluid('75x kubejs:orthoxylene'), Fluid('50x kubejs:metaxylene'), Fluid('75x kubejs:paraxylene')],
        [Fluid('400x kubejs:xylene')]
    )
})

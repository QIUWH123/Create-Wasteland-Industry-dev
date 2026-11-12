// priority: 7896

ServerEvents.recipes(event => {
// Crude-Oil Fractionation: Crude Oil -> Residual Oil + Wax Oil + Diesel + Kerosene + Naphtha
// Physical Separation, Petroleum Fractions Have No Single Formula
    event.recipes.tfmg.distillation(
        [
            '950x kubejs:residual_oil',
            '500x kubejs:wax_oil',
            '250x kubejs:diesel',
            '200x kubejs:kerosene',
            '100x kubejs:naphtha'
        ],
        ['2000x tfmg:crude_oil']
    )

// FCC-Effluent Fractionation: FCC Effluent -> Slurry Oil + Diesel + Gasoline + LPG + Propylene + Dry Gas
// Physical Separation, Petroleum Fractions Have No Single Formula
    event.recipes.tfmg.distillation(
        [
            '700x kubejs:slurry_oil',
            '350x kubejs:diesel',
            '700x kubejs:gasoline',
            '150x kubejs:lpg',
            '100x kubejs:propylene',
            '250x kubejs:dry_gas'
        ],
        ['2000x kubejs:fcc_effluent']
    )

// Visbreaker-Effluent Fractionation: Visbreaker Effluent -> Visbreaker Residue + Heavy Fuel Oil + Diesel + Naphtha + Cracked Gas
// Physical Separation, Petroleum Fractions Have No Single Formula
    event.recipes.tfmg.distillation(
        [
            '1600x kubejs:visbreaker_residue',
            '50x kubejs:heavy_fuel_oil',
            '200x kubejs:diesel',
            '100x kubejs:naphtha',
            '100x kubejs:cracked_gas'
        ],
        ['2000x kubejs:visbreaker_effluent']
    )

// Cracked Naphtha Fractionation: Condensed Cracked Naphtha -> Pyrolysis Gasoline + C3H8 + C3H6 + C2H6 + C2H4
// Physical Separation, Feed And Pyrolysis Gasoline Are Mixtures
    event.recipes.tfmg.distillation(
        [
            '250x kubejs:pyrolysis_gasoline',
            '50x kubejs:propane',
            '100x kubejs:propylene',
            '100x kubejs:ethane',
            '250x kubejs:ethylene'
        ],
        ['500x kubejs:condensed_cracked_naphtha']
    )

// Aromatic Mixture Separation: Aromatic Mixture -> C8H10 (Xylenes) + C7H8 (Toluene) + C6H6 (Benzene)
// Physical Separation Preserves 600 Mol: 200 Mol Of Each Aromatic Gas
    event.recipes.tfmg.distillation(
        ['400x kubejs:xylene', '400x kubejs:toluene', '400x kubejs:benzene'],
        ['600x kubejs:aromatic_mix']
    )

// Xylene Isomer Separation: Mixed C8H10 -> Separated o-C8H10 + m-C8H10 + p-C8H10 Fractions
// Combined Isomer Separation Preserves 200 Mol Across Registered Gas And Liquid Forms
    event.recipes.tfmg.distillation(
        ['75x kubejs:orthoxylene', '50x kubejs:metaxylene', '75x kubejs:paraxylene'],
        ['400x kubejs:xylene']
    )
})

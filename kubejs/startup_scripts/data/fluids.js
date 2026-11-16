// priority: 8399

// Fluid Data Definitions

global.moltenMetals = [
    ['molten_aluminum', 0xe8faff],
    ['molten_vanadium', 0xede8ed],
    ['molten_tin', 0xfffaf0],
    ['molten_silver', 0xd4fff9],
    ['molten_molybdenum', 0xd4fff9],
    ['molten_titanium', 0xffa29c],
    ['molten_chromium', 0xe4e6eb],
    ['molten_platinum', 0xb8ccff],
    ['molten_andesite_alloy', 0xd4fff9],
    ['molten_zinc', 0x71eba5],
    ['molten_gold', 0xfff860],
    ['molten_iron', 0xff8a8a],
    ['molten_steel', 0xffad8a],
    ['molten_slag', 0xfff760],
    ['molten_undeoxidized_steel', 0xffad8a],
    ['molten_stainless_steel', 0xf0f7ff],
    ['molten_lithium', 0xfff1d9],
    ['molten_magnesium', 0xa9b9c4],
    ['molten_netherite', 0x403d45],
    ['molten_industrial_iron', 0xff8a8a],
    ['molten_pig_iron', 0xffabab],
    ['molten_cast_iron', 0xff9191],
    ['molten_copper', 0xff8864],
    ['molten_brass', 0xffc800],
    ['molten_lead', 0x95a1ff],
    ['molten_cobalt', 0xa7c9e8],
    ['molten_nickel', 0xf2f2d0],
    ['molten_constantan', 0xf5dfb3],
    ['molten_bronze', 0x7d511b],
    ['molten_electrum', 0x9e8518],
    ['molten_saltpeter', 0xff75d8],
    ['molten_potassium_sodium_nitrate', 0xfffbbf]
]

global.specialFluids = [
    [
        'redstone_acid',
        null,
        'special',
        ['kubejs:fluid/redstone_acid_still', 'kubejs:fluid/redstone_acid_flow'],
        {
            container: 'kubejs:item/fluid_container',
            overlay: 'kubejs:item/fluids/redstone_acid'
        }
    ],
    [
        'molten_sticky_resin',
        null,
        'special',
        ['kubejs:fluid/molten_sticky_resin_still', 'kubejs:fluid/molten_sticky_resin_flow'],
        {
            container: 'kubejs:item/fluid_container',
            overlay: 'kubejs:item/fluids/sticky_resin'
        }
    ],
    [
        'pulp',
        null,
        'special',
        ['kubejs:fluid/pulp_still', 'kubejs:fluid/pulp_flow'],
        {
            container: 'kubejs:item/fluid_container',
            overlay: 'kubejs:item/fluids/pulp'
        }
    ],
    [
        'fine_pulp',
        null,
        'special',
        ['kubejs:fluid/fine_pulp_still', 'kubejs:fluid/fine_pulp_flow'],
        {
            container: 'kubejs:item/fluid_container',
            overlay: 'kubejs:item/fluids/fine_pulp'
        }
    ],
    [
        'concentrated_sulfuric_acid',
        null,
        'special',
        ['kubejs:fluid/concentrated_sulfuric_acid_still', 'kubejs:fluid/concentrated_sulfuric_acid_flow'],
        {
            container: 'kubejs:item/fluid_container',
            overlay: 'kubejs:item/fluids/concentrated_sulfuric_acid'
        }
    ],
    [
        'sulfuric_acid',
        null,
        'special',
        ['kubejs:fluid/sulfuric_acid_still', 'kubejs:fluid/sulfuric_acid_flow'],
        {
            container: 'kubejs:item/fluid_container',
            overlay: 'kubejs:item/fluids/sulfuric_acid'
        }
    ],
    [
        'liquid_silicon',
        null,
        'special',
        ['tfmg:fluid/liquid_silicon_still', 'tfmg:fluid/liquid_silicon_flow'],
        {
            container: 'kubejs:item/fireproof_bucket',
            overlay: 'tfmg:item/liquid_silicon_bucket',
            tags: ['cwi:moltens']
        }
    ]
]

global.thickFluids = [
    ['condensed_air', 0xffffff],
    ['syrup', 0xd4be5d],
    ['wheat_juice', 0xd4be5d],
    ['molten_slime', 0xa5ff3a],
    ['molten_rubber', 0xe5a020],
    ['chromatic_waste', 0xc800a0],
    ['wood_vinegar', 0x9c7b60],
    ['humic_acid_slurry', 0x6b4226],
    ['thermophile_broth', 0xa64324],
    ['ammonia_solution', 0xffd5ac],
    ['calcium_chloride_solution', 0xf5f4df],
    ['nitrate_solution', 0xf8ffee],
    ['molten_polyethylene', 0xe4e8eb],
    ['molten_polypropylene', 0xd0eef7],
    ['molten_polyvinyl_chloride', 0xe8e8ca],
    ['molten_polybenzimidazole', 0x48484f],
    ['wax_oil', 0x6b4226],
    ['residual_oil', 0x3a1a0a],
    ['visbreaker_residue', 0x5a2a1a],
    ['heavy_fuel_oil', 0x4a2a1a],
    ['slurry_oil', 0x3a2a1a],
    ['coke_oil', 0x2a1a0a],
    ['molten_pet', 0xc8c8b8],
    ['ferric_chloride', 0x6b4226]
]

global.thinFluids = [
    ['calcium_solution', 0xfff7ba],
    ['salt_solution', 0x62deff],
    ['adipic_acid_solution', 0xe0f0ff],
    ['potassium_solution', 0x88aadd],
    ['silicate_solution', 0xc0d0d0],
    ['hexamethylenediamine_solution', 0xd0d0b0],
    ['distilled_water', 0xb0eeff],
    ['sodium_carbonate_solution', 0xdcefe8]
]

global.normalFluids = [
    ['gasoline', 0xccb17d],
    ['diesel', 0xbea8a4],
    ['naphtha', 0x684905],
    ['kerosene', 0x7c8b75],
    ['creosote', 0x010101],
    ['lubrication_oil', 0x9d9b7f],
    ['cooling_fluid', 0x7bbf81],
    ['napalm', 0xc0d037],
    ['ethylene_glycol', 0x9ccccc],
    ['cyclohexanone', 0xc8c8c8],
    ['magnesium_chloride_solution', 0xa8d0d0],
    ['urea_solution', 0xe5e8d3],
    ['visbreaker_effluent', 0x6a3a1a],
    ['adiponitrile', 0xb0c8c8],
    ['paraxylene', 0xc8d8e0],
    ['orthoxylene', 0xc8d0d8],
    ['metaxylene', 0xc8d0d8],
    ['nitrogen_fertilizer', 0xffeb63],
    ['nitric_acid', 0xc25a34],
    ['caustic_soda', 0xffd6c4],
    ['muriatic_acid', 0xc0e030],
    ['acetic_acid', 0xf0e68c],
    ['propionic_acid', 0xffdab9],
    ['lactic_acid', 0xffcba4],
    ['raw_brine', 0x2a5da8],
    ['edc', 0x90b8b0],
    ['alkaline_brine', 0x5957de],
    ['pan_precursor', 0x8b6b50],
    ['acetone', 0x90a0a0],
    ['phenol', 0xc6f0f5],
    ['epichlorohydrin', 0xf3f5da],
    ['cyclohexanol', 0x6080a0],
    ['cyclohexane', 0x8098b0],
    ['condensed_natural_gas', 0xc7fffa],
    ['vinyl_chloride_monomer', 0xa0a090],
    ['condensed_cracked_naphtha', 0xc25a34],
    ['condensed_cracked_ethane', 0xd2e6aa],
    ['condensed_cracked_propane', 0x97c2a1]
]

global.chemicalFluids = [
    ['dewaxed_oil', 0xc8b080],
    ['ammonium_solution', 0xffffff],
    ['pyrolysis_gasoline', 0xd4a040],
    ['raffinate', 0x8a8a70],
    ['fcc_effluent', 0x8a6a3a],
    ['aromatic_solvent', 0xd4c8a0],
    ['methanol', 0xe0b040],
    ['synthetic_ester_base_oil', 0xf0c060],
    ['epoxy_resin', 0xd0a050],
    ['paraffin_oil', 0xffd070],
    ['cracked_paraffin_oil', 0xe8b840],
    ['reformate', 0x4a6a80],
    ['aromatic_mix', 0x5a7a90]
]

global.gases = [
    ['lpg', 0xf5e687],
    ['butane', 0xad77d4],
    ['propane', 0x88bf80],
    ['hydrogen', 0xd0f2f5],
    ['ethylene', 0xbcadcc],
    ['propylene', 0xc0d1b4],
    ['neon', 0x9dede9],
    ['carbon_dioxide', 0x525252],
    ['oxygen', 0xfafffa],
    ['nitrogen', 0xd0e0f0],
    ['nitrogen_dioxide', 0xf08060],
    ['ammonia', 0xffe5c0],
    ['chlorine', 0xe8ff40],
    ['natural_gas', 0xe0ffff],
    ['argon', 0xc0a0c0],
    ['helium', 0xd0c0e0],
    ['hydrogen_sulfide', 0xffd070],
    ['sulfur_dioxide', 0xebb92f],
    ['steam', 0xf8f8f8],
    ['ethane', 0xe0f0c0],
    ['cracked_ethane', 0xd8e8a8],
    ['cracked_propane', 0xb0d8b8],
    ['cracked_naphtha', 0xe07050],
    ['purified_natural_gas', 0xe0ffff],
    ['methane', 0x7090a8],
    ['benzene', 0x80a0c0],
    ['toluene', 0x90b0d0],
    ['xylene', 0xa0c0e0],
    ['butadiene', 0xcccccc],
    ['nitrous_oxide', 0xa0c8d0],
    ['dry_gas', 0xc0c0c0],
    ['cracked_gas', 0xc8c0b0],
    ['natural_gas_depleted', 0xc8d0c8],
    ['syngas', 0xb09070],
    ['air', 0xffffff],
    ['bio_gas', 0xffffff]
]

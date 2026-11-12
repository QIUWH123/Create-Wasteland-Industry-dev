// priority: 4793

// FluidTagAdditions
ServerEvents.tags('fluid', event => {
// WaterVariants
    event.add('cwi:water', ['minecraft:water', 'kubejs:distilled_water'])

    event.add('c:water', waterFluids)
    event.add('minecraft:water', waterFluids)

// FuelFluids
    event.add('create_sa:fuel_fluid', ['createdieselgenerators:plant_oil', 'createdieselgenerators:biodiesel'])

    event.add('create_sa:water_fluid', 'kubejs:distilled_water')

// MoltenHotFluidTag
    event.add('kubejs:molten_hot', moltenHotFluids)
    event.add('cwi:moltens', getMaterial('silicon', 'fluid'))

// AcidFluids
    event.add('kubejs:acid', [
        'kubejs:redstone_acid',
        'kubejs:concentrated_sulfuric_acid',
        'kubejs:nitric_acid',
        'kubejs:muriatic_acid',
        'kubejs:acetic_acid',
        'kubejs:propionic_acid',
        'kubejs:lactic_acid',
        'kubejs:wood_vinegar',
        'kubejs:humic_acid_slurry',
        'kubejs:chromatic_waste',
        'kubejs:sulfuric_acid'
    ])

// BaseFluids
    event.add('kubejs:base', ['kubejs:caustic_soda', 'kubejs:ammonia_solution', 'kubejs:sodium_carbonate_solution'])

// OrganicSolvents
    event.add('kubejs:organic_solvent', [
        'kubejs:methanol',
        'kubejs:acetone',
        'kubejs:benzene',
        'kubejs:toluene',
        'kubejs:xylene',
        'kubejs:epichlorohydrin',
        'kubejs:phenol',
        'kubejs:cyclohexane',
        'kubejs:cyclohexanol',
        'kubejs:paraffin_oil',
        'kubejs:cracked_paraffin_oil',
        'kubejs:reformate',
        'kubejs:aromatic_mix',
        'kubejs:condensed_cracked_propane',
        'kubejs:synthetic_ester_base_oil',
        'kubejs:epoxy_resin',
        'kubejs:vinyl_chloride_monomer',
        'kubejs:pan_precursor',
        'kubejs:hexamethylenediamine_solution',
        'kubejs:adipic_acid_solution',
        'kubejs:condensed_natural_gas',
        'kubejs:condensed_cracked_naphtha',
        'kubejs:condensed_cracked_ethane',
        getMaterial('polyethylene', 'fluid'),
        getMaterial('polypropylene', 'fluid'),
        getMaterial('polyvinyl_chloride', 'fluid')
    ])

// NormalFluids
    event.add('kubejs:normal_fluids', [
        'kubejs:salt_solution',
        'kubejs:raw_brine',
        'kubejs:nitrate_solution',
        'kubejs:alkaline_brine',
        'kubejs:silicate_solution',
        'kubejs:distilled_water',
        'kubejs:nitrogen_fertilizer',
        'kubejs:wheat_juice',
        'kubejs:syrup',
        'kubejs:origin_blood',
        'kubejs:molten_slime',
        'kubejs:molten_rubber',
        'kubejs:molten_sticky_resin'
    ])

// GaseousFluids
    event.add('kubejs:gas', [
        'kubejs:oxygen',
        'kubejs:nitrogen',
        'kubejs:nitrogen_dioxide',
        'kubejs:ammonia',
        'kubejs:chlorine',
        'kubejs:natural_gas',
        'kubejs:argon',
        'kubejs:helium',
        'kubejs:hydrogen_sulfide',
        'kubejs:sulfur_dioxide',
        'kubejs:steam',
        'kubejs:ethane',
        'kubejs:cracked_ethane',
        'kubejs:cracked_propane',
        'kubejs:cracked_naphtha',
        'kubejs:purified_natural_gas',
        'kubejs:methane',
        'kubejs:syngas',
        'kubejs:benzene',
        'kubejs:toluene',
        'kubejs:xylene'
    ])
})

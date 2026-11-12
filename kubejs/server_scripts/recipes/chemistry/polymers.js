// priority: 7890

ServerEvents.recipes(event => {
// Benzene Hydrogenation: C6H6 + 3 H2 -> C6H12
// Gas Benzene Uses 2 mB Per Mol And Liquid Cyclohexane Uses 1 mB Per Mol
    event.recipes.tfmg
        .vat_machine_recipe(
            ['250x kubejs:cyclohexane', 'kubejs:nickel_catalyst'],
            ['500x kubejs:benzene', '1500x kubejs:hydrogen', 'kubejs:nickel_catalyst'],
            250
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Cyclohexane Oxidation To Alcohol/Ketone Mixture: 4 C6H12 + 3 O2 -> 2 C6H12O + 2 C6H10O + 2 H2O
// Combined Cyclohexanol And Cyclohexanone Branches, Cobalt Catalyst Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:cyclohexanol', '500x kubejs:cyclohexanone', '500x minecraft:water', 'kubejs:cobalt_catalyst'],
            ['1000x kubejs:cyclohexane', '1500x kubejs:oxygen', 'kubejs:cobalt_catalyst'],
            300
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Cyclohexanol Oxidation To Adipic Acid: C6H12O + 2 HNO3 -> C6H10O4 + N2O + 2 H2O
// Aggregate Oxidation Equation, Solution Carrier Water Is Unspecified
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:adipic_acid_solution', '1000x kubejs:nitrous_oxide', '1000x minecraft:water'],
            ['500x kubejs:cyclohexanol', '1000x kubejs:nitric_acid'],
            100
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])

// Adiponitrile Formation: C6H10O4 + 2 NH3 -> C6H8N2 + 4 H2O
// Aggregate Amidation And Dehydration Equation
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:adiponitrile', '2000x minecraft:water'],
            ['500x kubejs:adipic_acid_solution', '2000x kubejs:ammonia'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
        .set('heat_level', 2)

// Adiponitrile Hydrogenation: C6H8N2 + 4 H2 -> C6H16N2
// Nickel Catalyst Is Returned, Solution Carrier Water Is Unspecified
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:hexamethylenediamine_solution', 'kubejs:nickel_catalyst'],
            ['500x kubejs:adiponitrile', '4000x kubejs:hydrogen', 'kubejs:nickel_catalyst'],
            250
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
        .set('heat_level', 2)

// Nylon Salt Formation: C6H16N2 + C6H10O4 -> C12H26N2O4
// Hexamethylenediammonium Adipate Salt, No Condensation Water Yet
    event.recipes.tfmg
        .vat_machine_recipe(
            ['4x kubejs:nylon_salt_crystal'],
            ['500x kubejs:hexamethylenediamine_solution', '500x kubejs:adipic_acid_solution'],
            120
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
        .set('heat_level', 2)

// Cumene Route To Phenol And Acetone: C6H6 + C3H6 + O2 -> C6H6O + C3H6O
// Gas Reactants Use 2 mB Per Mol And Liquid Products Use 1 mB Per Mol
    event.recipes.tfmg
        .vat_machine_recipe(
            ['250x kubejs:phenol', '250x kubejs:acetone', '50x kubejs:sulfuric_acid'],
            ['500x kubejs:benzene', '500x kubejs:propylene', '500x kubejs:oxygen', '50x kubejs:sulfuric_acid'],
            240
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Bisphenol-A Synthesis: 2 C6H6O + C3H6O -> C15H16O2 + H2O
// Acid Catalyst Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            ['2x kubejs:bisphenol_a', '250x minecraft:water', '50x kubejs:sulfuric_acid'],
            ['500x kubejs:phenol', '250x kubejs:acetone', '50x kubejs:sulfuric_acid'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Epichlorohydrin Aggregate Route: C3H6 + 2 Cl2 + 3 NaOH -> C3H5ClO + 3 NaCl + 2 H2O
// Aggregate Allyl Chloride And Dichlorohydrin Route Including HCl Neutralization
    event.recipes.tfmg
        .vat_machine_recipe(
            ['125x kubejs:epichlorohydrin', '375x kubejs:salt_solution', '250x minecraft:water'],
            ['375x kubejs:caustic_soda', '500x kubejs:chlorine', '250x kubejs:propylene'],
            280
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Epoxy-Resin Production: n C15H16O2 + n C3H5ClO + n NaOH -> [C18H20O3]n + n NaCl + n H2O
// Formal Repeat Unit Model Ignoring Chain Ends, Resin Grade Is Unspecified
    event.recipes.tfmg
        .vat_machine_recipe(
            ['250x kubejs:epoxy_resin', '250x kubejs:salt_solution', '250x minecraft:water'],
            ['2x kubejs:bisphenol_a', '250x kubejs:epichlorohydrin', '250x kubejs:caustic_soda'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])

// Polyethylene Formation: n C2H4 -> [CH2-CH2]n
// Addition Polymerization, Quantities Represent Repeat Units
    event.recipes.tfmg
        .vat_machine_recipe([molten('polyethylene', 100)], ['200x kubejs:ethylene'], 80)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Polyethylene Formation, Zinc Variant: n C2H4 -> [CH2-CH2]n
// Same Repeat Equation, Returned Zinc Does Not Establish A Suitable Initiator
    event.recipes.tfmg
        .vat_machine_recipe([molten('polyethylene', 100), powder('zinc')], ['200x kubejs:ethylene', powder('zinc')], 50)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Polypropylene Formation: n C3H6 -> [CH2-CH(CH3)]n
// Addition Polymerization, Suitable Catalyst Conditions Are Implicit
    event.recipes.tfmg
        .vat_machine_recipe([molten('polypropylene', 100)], ['200x kubejs:propylene'], 120)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Polyvinyl Chloride Production

// Ethylene Dichlorination: C2H4 + Cl2 -> C2H4Cl2
// EDC Is 1,2 Dichloroethane, Iron Catalyst Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:edc', 'kubejs:iron_catalyst'],
            ['1000x kubejs:ethylene', '1000x kubejs:chlorine', 'kubejs:iron_catalyst'],
            120
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// EDC Cracking To Vinyl Chloride: C2H4Cl2 -> C2H3Cl + HCl
// EDC Cracking Produces Vinyl Chloride And HCl
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:vinyl_chloride_monomer', '500x kubejs:muriatic_acid'],
            ['500x kubejs:edc'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// PVC Formation: n C2H3Cl -> [CH2-CHCl]n
// Addition Polymerization, This Equation Does Not Validate The Catalyst System
    event.recipes.tfmg
        .vat_machine_recipe(
            [molten('polyvinyl_chloride', 1000), 'kubejs:sulfur_copper_catalyst'],
            ['1000x kubejs:vinyl_chloride_monomer', 'kubejs:sulfur_copper_catalyst'],
            150
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// PVC Formation, Zinc Variant: n C2H3Cl -> [CH2-CHCl]n
// Same Repeat Equation, This Equation Does Not Validate The Catalyst System
    event.recipes.tfmg
        .vat_machine_recipe(
            [molten('polyvinyl_chloride', 1000), 'kubejs:sulfur_copper_catalyst', powder('zinc')],
            ['1000x kubejs:vinyl_chloride_monomer', 'kubejs:sulfur_copper_catalyst', powder('zinc')],
            90
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Terephthalic-Acid Synthesis: C8H10 + 3 O2 -> C8H6O4 + 2 H2O
// Para Xylene Oxidation, Catalyst Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            ['kubejs:terephthalic_acid', '250x minecraft:water', 'kubejs:oxidation_catalyst'],
            ['125x kubejs:paraxylene', '750x kubejs:oxygen', 'kubejs:oxidation_catalyst'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Ethylene-Glycol Aggregate Synthesis: 2 C2H4 + O2 + 2 H2O -> 2 C2H6O2
// Aggregate Ethylene Oxide Formation And Hydration
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:ethylene_glycol', 'kubejs:silver_catalyst'],
            ['1000x kubejs:ethylene', '500x kubejs:oxygen', '500x minecraft:water', 'kubejs:silver_catalyst'],
            180
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// PET Formation: n C8H6O4 + n C2H6O2 -> [C10H8O4]n + 2n H2O
// Bulk Condensation Equation Ignores Chain Ends
    event.recipes.tfmg
        .vat_machine_recipe(
            ['250x kubejs:molten_pet', '500x minecraft:water'],
            ['2x kubejs:terephthalic_acid', '250x kubejs:ethylene_glycol'],
            350
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// PET Formation, Larger Batch: n C8H6O4 + n C2H6O2 -> [C10H8O4]n + 2n H2O
// Bulk Condensation Equation Ignores Chain Ends
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:molten_pet', '1000x minecraft:water'],
            ['4x kubejs:terephthalic_acid', '500x kubejs:ethylene_glycol'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)
})

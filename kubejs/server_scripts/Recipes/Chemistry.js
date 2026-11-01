// Every Registered Substance Must Retain Its Defined Physical State Across Recipes
// Reference Reaction Conditions Must Not Override A Substance's Registered State
// Register A Separate Form With Its Own ID Before Using A Different Physical State
// Mole Accounting Uses 2 mB Per Mol For Registered Gases And 1 mB Per Mol For Registered Liquids
// Define Moles Per Item For Each Solid Material And Use That Value Consistently Across Recipes
// Balance Reaction Equations And Convert Coefficients Using These Mole Accounting Rules
// Mixtures Require Defined Compositions Before A Unique Molecular Equation Can Be Written
// Reference Equations Do Not Prove Current Recipe Quantities Are Balanced, Flag Any Mismatches


ServerEvents.recipes(event => {

// Create Mixing And Catalyst Preparation

// Pyrite Preparation: Fe + 2 S -> FeS2
// Formal Composition Equation Only, Not Proof Of Selective Pyrite Formation
    event.recipes.create.mixing('kubejs:pyrite_powder', [
        '2x kubejs:sulfur_powder',
        'kubejs:iron_powder'
    ]).heated()

// Caustic-soda Recovery: NaOH(aq) -> NaOH(s)
// Solvent Evaporation Is Implicit
    event.recipes.create.mixing('kubejs:caustic_soda_powder', '125x kubejs:caustic_soda').heated()

// Salt Recovery: Na+(aq) + Cl-(aq) -> NaCl(s)
// Solvent Evaporation Is Implicit
    event.recipes.create.mixing('ratatouille:salt', '125x kubejs:salt_solution').heated()

// Soda Recovery: Na2CO3(aq) -> Na2CO3(s)
// Solution Uses 1 mB Per Mol Of Na2CO3, Soda Powder Represents 125 Mol Per Item
// Carrier Water And Solvent Evaporation Are Implicit
    event.recipes.create.mixing('kubejs:soda_powder', '125x kubejs:sodium_carbonate_solution')
        .heated()
        .id('cwi:mixing/soda_powder_from_sodium_carbonate_solution')

// Sugar Recovery: C12H22O11(aq) -> C12H22O11(s)
// Sucrose Reference Only, Sugar Composition Is Not Defined
    event.recipes.create.mixing('minecraft:sugar', '125x kubejs:syrup').heated()

// Nitrate Recovery: Dissolved Nitrate Salt -> Solid Nitrate Salt
// Nitrate Counter Ion Is Unspecified, No Unique Molecular Equation
    event.recipes.create.mixing('tfmg:nitrate_dust', '125x kubejs:nitrate_solution').heated()

// Caustic-soda Dissolution: NaOH(s) -> Na+(aq) + OH-(aq)
    event.recipes.create.mixing('125x kubejs:caustic_soda', [
        'kubejs:caustic_soda_powder',
        '125x kubejs:distilled_water'
    ])

// Syrup Preparation: C12H22O11(s) -> C12H22O11(aq)
// Sucrose Reference Only, Sugar Composition Is Not Defined
    event.recipes.create.mixing('125x kubejs:syrup', [
        '125x kubejs:distilled_water',
        'minecraft:sugar'
    ])

// Salt-solution Preparation: NaCl(s) -> Na+(aq) + Cl-(aq)
    event.recipes.create.mixing('125x kubejs:salt_solution', [
        '125x kubejs:distilled_water',
        'ratatouille:salt'
    ])

// Halite Dissolution: NaCl(s) -> Na+(aq) + Cl-(aq)
    event.recipes.create.mixing('125x kubejs:raw_brine', [
        '125x #cwi:water',
        'kubejs:halite_powder'
    ])

// Ferric-chloride Synthesis: 2 Fe + 3 Cl2 -> 2 FeCl3
    event.recipes.create.mixing('125x kubejs:ferric_chloride', [
        '375x kubejs:chlorine',
        'kubejs:iron_powder'
    ])

// Nitrate-solution Preparation: Solid Nitrate Salt -> Dissolved Nitrate Salt
// Nitrate Counter Ion Is Unspecified, No Unique Molecular Equation
    event.recipes.create.mixing('125x kubejs:nitrate_solution', [
        '125x kubejs:distilled_water',
        'tfmg:nitrate_dust'
    ])

// Chlorine-copper Catalyst Preparation: Cu + Cl2 -> CuCl2
// Reference If The Catalyst Represents Copper(II) Chloride
    event.recipes.create.mixing('kubejs:chlorine_copper_catalyst', [
        'kubejs:copper_powder',
        '250x kubejs:chlorine'
    ]).heated()

// Nickel Catalyst Preparation: Nickel Powder + Alumina -> Supported Nickel Catalyst
// Supported Ni/Al2O3 Assembly, Not A New Molecular Compound
    event.recipes.create.mixing('kubejs:nickel_catalyst', [
        'kubejs:nickel_powder',
        'kubejs:alumina_powder'
    ]).heated()

// Cobalt Catalyst Preparation: Cobalt Powder + Alumina -> Supported Cobalt Catalyst
// Supported Co/Al2O3 Assembly, Activation Is Unspecified
    event.recipes.create.mixing('kubejs:cobalt_catalyst', [
        'kubejs:cobalt_powder',
        'kubejs:alumina_powder'
    ]).heated()

// Iron Catalyst Preparation: Iron Powder + Alumina + Potassium Powder -> Promoted Iron Catalyst
// Supported Iron With Potassium Promoter, Active Phases Are Unspecified
    event.recipes.create.mixing('kubejs:iron_catalyst', [
        'kubejs:iron_powder',
        'kubejs:alumina_powder',
        'kubejs:potassium_powder'
    ]).heated()

// Platinum Catalyst Preparation: Platinum Powder + Alumina -> Supported Platinum Catalyst
// Supported Pt/Al2O3 Assembly, Not A New Molecular Compound
    event.recipes.create.mixing('kubejs:platinum_catalyst', [
        'kubejs:platinum_powder',
        'kubejs:alumina_powder'
    ]).heated()

// Sulfur-copper Catalyst Preparation: Copper Powder + Zinc Powder + Sulfur Powder -> Sulfur-copper Catalyst
// Catalyst Composition Is Unspecified, No Unique Molecular Equation
    event.recipes.create.mixing('kubejs:sulfur_copper_catalyst', [
        'kubejs:copper_powder',
        'kubejs:zinc_powder',
        'kubejs:sulfur_powder'
    ]).heated()

// Dehydrogenation Catalyst Preparation: Iron Oxide + Chromium Oxide -> Mixed-oxide Catalyst
// Mixed Oxide Catalyst Assembly, Exact Oxide Phases Are Unspecified
    event.recipes.create.mixing('kubejs:dehydrogenation_catalyst', [
        'kubejs:iron_oxide_powder',
        'kubejs:chromium_oxide_powder'
    ]).heated()

// Oxidation Catalyst Preparation: Cobalt Powder + Manganese Powder -> Oxidation Catalyst
// Catalyst Assembly, Active Oxidation States Are Unspecified
    event.recipes.create.mixing('kubejs:oxidation_catalyst', [
        'kubejs:cobalt_powder',
        'kubejs:manganese_powder'
    ]).heated()

// Silver Catalyst Preparation: Silver Powder + Alumina -> Supported Silver Catalyst
// Supported Ag/Al2O3 Assembly, Not A New Molecular Compound
    event.recipes.create.mixing('kubejs:silver_catalyst', [
        'kubejs:silver_powder',
        'kubejs:alumina_powder'
    ]).heated()

// Phosphoric-acid Catalyst Preparation: Ca3(PO4)2 + 3 H2SO4 -> 2 H3PO4 + 3 CaSO4
// Reference Only If Phosphate Represents Ca3(PO4)2, Sulfate Byproduct Is Omitted
    event.recipes.create.mixing('kubejs:phosphoric_acid_catalyst', [
        'kubejs:phosphate_powder',
        '50x kubejs:sulfuric_acid'
    ]).heated()

// Zeolite Catalyst Preparation: Zeolite Powder + Alumina -> Zeolite/alumina Catalyst
// Variable Zeolite Composition, Catalyst Assembly Rather Than A Defined Reaction
    event.recipes.create.mixing('kubejs:zeolite_catalyst', [
        'kubejs:zeolite_powder',
        'kubejs:alumina_powder'
    ]).heated()

// Alumina Synthesis: 4 Al + 3 O2 -> 2 Al2O3
    event.recipes.create.mixing('kubejs:alumina_powder', [
        '2x kubejs:aluminum_powder',
        '375x kubejs:oxygen'
    ]).heated()

// Water Boiling

// Distilled-water Boiling, Heated: H2O(l) -> H2O(g)
    event.recipes.createdieselgenerators.distillation(['250x kubejs:steam'], ['125x kubejs:distilled_water'], 150).heated()

// Distilled-water Boiling, Superheated: H2O(l) -> H2O(g)
    event.recipes.createdieselgenerators.distillation(['250x kubejs:steam'], ['125x kubejs:distilled_water'], 75).superheated()

// Water Boiling, Heated: H2O(l) -> H2O(g)
    event.recipes.createdieselgenerators.distillation(['250x kubejs:steam'], ['125x minecraft:water'], 200).heated()

// Water Boiling, Superheated: H2O(l) -> H2O(g)
    event.recipes.createdieselgenerators.distillation(['250x kubejs:steam'], ['125x minecraft:water'], 100).superheated()

// Tower Physical Separation

// Tower Water Boiling: H2O(l) -> H2O(g)
    event.recipes.tfmg.distillation(['4000x kubejs:steam'], ['2000x minecraft:water'])

// Tower Distilled-water Boiling: H2O(l) -> H2O(g)
    event.recipes.tfmg.distillation(['4000x kubejs:steam'], ['2000x kubejs:distilled_water'])

// Liquid-air Fractionation: Liquid Air Mixture -> O2(g) + Ar(g) + N2(g)
// Physical Separation, Output Proportions Are Gameplay Values
    event.recipes.tfmg.distillation([
        '800x kubejs:oxygen',
        '125x kubejs:argon',
        '3075x kubejs:nitrogen'
    ], ['2000x kubejs:condensed_air'])

// Helium Recovery From Natural Gas: Natural Gas Containing Helium -> Helium-depleted Natural Gas + He
// Physical Separation, Natural Gas Composition Is Unspecified
    event.recipes.tfmg.distillation([
        '1925x kubejs:natural_gas_depleted',
        '75x kubejs:helium'
    ], ['2000x kubejs:natural_gas'])

// Condensed Natural Gas Fractionation: Condensed Natural Gas Mixture -> C3H8(g) + C2H6(g) + CH4(g)
// Physical Separation Of A Mixture, Not Molecular Synthesis
    event.recipes.tfmg.distillation([
        '600x kubejs:propane',
        '1000x kubejs:ethane',
        '2400x kubejs:methane'
    ], ['2000x kubejs:condensed_natural_gas'])

// Crude-oil Fractionation: Crude Oil -> Residual Oil + Wax Oil + Diesel + Kerosene + Naphtha
// Physical Separation, Petroleum Fractions Have No Single Formula
    event.recipes.tfmg.distillation([
        '950x kubejs:residual_oil',
        '500x kubejs:wax_oil',
        '250x kubejs:diesel',
        '200x kubejs:kerosene',
        '100x kubejs:naphtha'
    ], ['2000x tfmg:crude_oil'])

// FCC-effluent Fractionation: FCC Effluent -> Slurry Oil + Diesel + Gasoline + LPG + Propylene + Dry Gas
// Physical Separation, Petroleum Fractions Have No Single Formula
    event.recipes.tfmg.distillation([
        '700x kubejs:slurry_oil',
        '350x kubejs:diesel',
        '700x kubejs:gasoline',
        '150x kubejs:lpg',
        '100x kubejs:propylene',
        '250x kubejs:dry_gas'
    ], ['2000x kubejs:fcc_effluent'])

// Visbreaker-effluent Fractionation: Visbreaker Effluent -> Visbreaker Residue + Heavy Fuel Oil + Diesel + Naphtha + Cracked Gas
// Physical Separation, Petroleum Fractions Have No Single Formula
    event.recipes.tfmg.distillation([
        '1600x kubejs:visbreaker_residue',
        '50x kubejs:heavy_fuel_oil',
        '200x kubejs:diesel',
        '100x kubejs:naphtha',
        '100x kubejs:cracked_gas'
    ], ['2000x kubejs:visbreaker_effluent'])

// Cracked Naphtha Fractionation: Condensed Cracked Naphtha -> Pyrolysis Gasoline + C3H8 + C3H6 + C2H6 + C2H4
// Physical Separation, Feed And Pyrolysis Gasoline Are Mixtures
    event.recipes.tfmg.distillation([
        '250x kubejs:pyrolysis_gasoline',
        '50x kubejs:propane',
        '100x kubejs:propylene',
        '100x kubejs:ethane',
        '250x kubejs:ethylene'
    ], ['500x kubejs:condensed_cracked_naphtha'])

// Aromatic Mixture Separation: Aromatic Mixture -> C8H10 (Xylenes) + C7H8 (Toluene) + C6H6 (Benzene)
// Physical Separation Preserves 600 Mol: 200 Mol Of Each Aromatic Gas
    event.recipes.tfmg.distillation([
        '400x kubejs:xylene',
        '400x kubejs:toluene',
        '400x kubejs:benzene'
    ], ['600x kubejs:aromatic_mix'])

// Xylene Isomer Separation: Mixed C8H10 -> Separated o-C8H10 + m-C8H10 + p-C8H10 Fractions
// Combined Isomer Separation Preserves 200 Mol Across Registered Gas And Liquid Forms
    event.recipes.tfmg.distillation([
        '75x kubejs:orthoxylene',
        '50x kubejs:metaxylene',
        '75x kubejs:paraxylene'
    ], ['400x kubejs:xylene'])

// Vat Processes And Reactions

// Steam Condensation: H2O(g) -> H2O(l)
    event.recipes.tfmg.vat_machine_recipe(['500x kubejs:distilled_water'], ['1000x kubejs:steam'], 400)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Steam Condensation With Blue Ice: H2O(g) -> H2O(l)
// Blue Ice To Ice Is A Cooling Item Conversion
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:distilled_water',
        'minecraft:ice'
    ], [
        '1000x kubejs:steam',
        'minecraft:blue_ice'
    ], 150)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Natural Gas CO2 Scrubbing: CO2 + 2 NaOH -> Na2CO3 + H2O
// Pack Feed Model Contains 10 Mol Percent CO2, The Remaining Gas Passes Through
// Caustic Soda Uses 1 mB Per Mol Of NaOH, With Carrier Water Implicit
// Sodium Carbonate Solution Uses 1 mB Per Mol Of Na2CO3, With Carrier Water Implicit
    event.recipes.tfmg.vat_machine_recipe([
        '900x kubejs:purified_natural_gas',
        '50x kubejs:sodium_carbonate_solution',
        '50x kubejs:distilled_water'
    ], [
        '1000x kubejs:natural_gas',
        '100x kubejs:caustic_soda'
    ], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
        .id('cwi:vat_machine_recipe/natural_gas_scrubbing')

// Natural-gas Liquefaction: Purified Natural Gas(g) -> Condensed Natural Gas(l)
// Mixture Phase Change, Blue Ice Represents Fictional Cryogenic Cooling
    event.recipes.tfmg.vat_machine_recipe([
        '250x kubejs:condensed_natural_gas',
        'minecraft:ice'
    ], [
        'minecraft:blue_ice',
        '500x kubejs:purified_natural_gas'
    ], 100)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Hydrogen-chloride Preparation: NaCl + H2SO4 -> NaHSO4 + HCl
    event.recipes.tfmg.vat_machine_recipe([
        '125x kubejs:muriatic_acid',
        'kubejs:sodium_bisulfate_powder'
    ], [
        'ratatouille:salt',
        '125x kubejs:sulfuric_acid'
    ], 90)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Deacon Chlorine Recovery: 4 HCl + O2 -> 2 Cl2 + 2 H2O
// Overall Deacon Reaction, Copper Catalyst Is Returned
    event.recipes.tfmg.vat_machine_recipe([
        'kubejs:chlorine_copper_catalyst',
        '1000x kubejs:chlorine',
        '500x minecraft:water'
    ], [
        'kubejs:chlorine_copper_catalyst',
        '1000x kubejs:muriatic_acid',
        '500x kubejs:oxygen'
    ], 60)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Deacon Chlorine Recovery, Larger Batch: 4 HCl + O2 -> 2 Cl2 + 2 H2O
// Overall Deacon Reaction, Copper Catalyst Is Returned
    event.recipes.tfmg.vat_machine_recipe([
        'kubejs:chlorine_copper_catalyst',
        '4000x kubejs:chlorine',
        '2000x minecraft:water'
    ], [
        'kubejs:chlorine_copper_catalyst',
        '4000x kubejs:muriatic_acid',
        '2000x kubejs:oxygen'
    ], 100)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Haber Ammonia Synthesis: N2 + 3 H2 <=> 2 NH3
// Iron Catalyst Is Returned
    event.recipes.tfmg.vat_machine_recipe([
        '400x kubejs:ammonia',
        'kubejs:iron_catalyst'
    ], [
        'kubejs:iron_catalyst',
        '200x kubejs:nitrogen',
        '600x kubejs:hydrogen'
    ], 240)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Haber Ammonia Synthesis, Two Catalyst Items: N2 + 3 H2 <=> 2 NH3
// Extra Catalyst Changes Duration, Not Stoichiometry
    event.recipes.tfmg.vat_machine_recipe([
        '400x kubejs:ammonia',
        'kubejs:iron_catalyst',
        'kubejs:iron_catalyst'
    ], [
        'kubejs:iron_catalyst',
        'kubejs:iron_catalyst',
        '200x kubejs:nitrogen',
        '600x kubejs:hydrogen'
    ], 120)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Ostwald Nitric-acid Synthesis: NH3 + 2 O2 -> HNO3 + H2O
// Overall Ostwald Route, Oxidation And Absorption Stages Are Combined
    event.recipes.tfmg.vat_machine_recipe([
        '50x kubejs:nitric_acid',
        '50x minecraft:water',
        'kubejs:platinum_catalyst'
    ], [
        '100x kubejs:ammonia',
        '200x kubejs:oxygen',
        'kubejs:platinum_catalyst'
    ], 100)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Kerosene/diesel Processing To Paraffin And Dewaxed Oil: Kerosene + Diesel -> Paraffin Oil + Dewaxed Oil
// Mixture Processing, Feed And Product Compositions Are Unspecified
    event.recipes.tfmg.vat_machine_recipe([
        '150x kubejs:paraffin_oil',
        '300x kubejs:dewaxed_oil',
        'kubejs:zeolite_catalyst'
    ], [
        '200x kubejs:kerosene',
        '250x kubejs:diesel',
        'kubejs:zeolite_catalyst'
    ], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])

// Wax-oil Catalytic Cracking: Wax Oil -> FCC Effluent
// Mixture Cracking, No Unique Balanced Molecular Equation
    event.recipes.tfmg.vat_machine_recipe([
        '2000x kubejs:fcc_effluent',
        'kubejs:zeolite_catalyst'
    ], [
        '1000x kubejs:wax_oil',
        'kubejs:zeolite_catalyst'
    ], 240)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Residual-oil Visbreaking: Residual Oil -> Visbreaker Effluent
// Mixture Thermal Cracking, No Unique Balanced Molecular Equation
    event.recipes.tfmg.vat_machine_recipe(['2000x kubejs:visbreaker_effluent'], ['2000x kubejs:residual_oil'], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Naphtha Catalytic Reforming: Naphtha -> Reformate + H2 + Coke Oil Cut
// Mixture Reforming, No Unique Balanced Molecular Equation
    event.recipes.tfmg.vat_machine_recipe([
        '925x kubejs:reformate',
        '50x kubejs:hydrogen',
        '50x kubejs:coke_oil',
        'kubejs:platinum_catalyst'
    ], [
        '1000x kubejs:naphtha',
        'kubejs:platinum_catalyst'
    ], 350)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Aromatic Extraction: Reformate -> Aromatic Extract + Raffinate
// Physical Solvent Extraction, Ethylene Glycol Is Returned
    event.recipes.tfmg.vat_machine_recipe([
        '600x kubejs:aromatic_mix',
        '325x kubejs:raffinate',
        '100x kubejs:ethylene_glycol'
    ], [
        '925x kubejs:reformate',
        '100x kubejs:ethylene_glycol'
    ], 150)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])

// Naphtha Steam Cracking: Naphtha -> Cracked Naphtha
// Mixture Steam Cracking, Steam Is Returned As Diluent
    event.recipes.tfmg.vat_machine_recipe([
        '1000x kubejs:cracked_naphtha',
        '200x kubejs:steam'
    ], [
        '500x kubejs:naphtha',
        '200x kubejs:steam'
    ], 180)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Cracked-naphtha Condensation: Cracked Naphtha(g) -> Condensed Cracked Naphtha(l)
// Mixture Phase Change, Blue Ice To Ice Is A Cooling Conversion
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:condensed_cracked_naphtha',
        'minecraft:ice'
    ], [
        'minecraft:blue_ice',
        '1000x kubejs:cracked_naphtha'
    ], 100)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Air Liquefaction: Air(g) -> Liquid Air
// Mixture Phase Change, Blue Ice Represents Fictional Cryogenic Cooling
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:condensed_air',
        'minecraft:ice'
    ], [
        'minecraft:blue_ice',
        '1000x tfmg:air'
    ], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Benzene Hydrogenation: C6H6 + 3 H2 -> C6H12
// Gas Benzene Uses 2 mB Per Mol And Liquid Cyclohexane Uses 1 mB Per Mol
    event.recipes.tfmg.vat_machine_recipe([
        '250x kubejs:cyclohexane',
        'kubejs:nickel_catalyst'
    ], [
        '500x kubejs:benzene',
        '1500x kubejs:hydrogen',
        'kubejs:nickel_catalyst'
    ], 250)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Cyclohexane Oxidation To Alcohol/ketone Mixture: 4 C6H12 + 3 O2 -> 2 C6H12O + 2 C6H10O + 2 H2O
// Combined Cyclohexanol And Cyclohexanone Branches, Cobalt Catalyst Is Returned
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:cyclohexanol',
        '500x kubejs:cyclohexanone',
        '500x minecraft:water',
        'kubejs:cobalt_catalyst'
    ], [
        '1000x kubejs:cyclohexane',
        '1500x kubejs:oxygen',
        'kubejs:cobalt_catalyst'
    ], 300)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Cyclohexanol Oxidation To Adipic Acid: C6H12O + 2 HNO3 -> C6H10O4 + N2O + 2 H2O
// Aggregate Oxidation Equation, Solution Carrier Water Is Unspecified
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:adipic_acid_solution',
        '1000x kubejs:nitrous_oxide',
        '1000x minecraft:water'
    ], [
        '500x kubejs:cyclohexanol',
        '1000x kubejs:nitric_acid'
    ], 100)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])

// Adiponitrile Formation: C6H10O4 + 2 NH3 -> C6H8N2 + 4 H2O
// Aggregate Amidation And Dehydration Equation
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:adiponitrile',
        '2000x minecraft:water'
    ], [
        '500x kubejs:adipic_acid_solution',
        '2000x kubejs:ammonia'
    ], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
        .set('heat_level', 2)

// Adiponitrile Hydrogenation: C6H8N2 + 4 H2 -> C6H16N2
// Nickel Catalyst Is Returned, Solution Carrier Water Is Unspecified
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:hexamethylenediamine_solution',
        'kubejs:nickel_catalyst'
    ], [
        '500x kubejs:adiponitrile',
        '4000x kubejs:hydrogen',
        'kubejs:nickel_catalyst'
    ], 250)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
        .set('heat_level', 2)

// Nylon Salt Formation: C6H16N2 + C6H10O4 -> C12H26N2O4
// Hexamethylenediammonium Adipate Salt, No Condensation Water Yet
    event.recipes.tfmg.vat_machine_recipe([ '4x kubejs:nylon_salt_crystal' ], [
        '500x kubejs:hexamethylenediamine_solution',
        '500x kubejs:adipic_acid_solution'
    ], 120)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
        .set('heat_level', 2)

// Cumene Route To Phenol And Acetone: C6H6 + C3H6 + O2 -> C6H6O + C3H6O
// Gas Reactants Use 2 mB Per Mol And Liquid Products Use 1 mB Per Mol
    event.recipes.tfmg.vat_machine_recipe([
        '250x kubejs:phenol',
        '250x kubejs:acetone',
        '50x kubejs:sulfuric_acid'
    ], [
        '500x kubejs:benzene',
        '500x kubejs:propylene',
        '500x kubejs:oxygen',
        '50x kubejs:sulfuric_acid'
    ], 240)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Bisphenol-A Synthesis: 2 C6H6O + C3H6O -> C15H16O2 + H2O
// Acid Catalyst Is Returned
    event.recipes.tfmg.vat_machine_recipe([
        '2x kubejs:bisphenol_a',
        '250x minecraft:water',
        '50x kubejs:sulfuric_acid'
    ], [
        '500x kubejs:phenol',
        '250x kubejs:acetone',
        '50x kubejs:sulfuric_acid'
    ], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Epichlorohydrin Aggregate Route: C3H6 + 2 Cl2 + 3 NaOH -> C3H5ClO + 3 NaCl + 2 H2O
// Aggregate Allyl Chloride And Dichlorohydrin Route Including HCl Neutralization
    event.recipes.tfmg.vat_machine_recipe([
        '125x kubejs:epichlorohydrin',
        '375x kubejs:salt_solution',
        '250x minecraft:water'
    ], [
        '375x kubejs:caustic_soda',
        '500x kubejs:chlorine',
        '250x kubejs:propylene'
    ], 280)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])

// Epoxy-resin Production: n C15H16O2 + n C3H5ClO + n NaOH -> [C18H20O3]n + n NaCl + n H2O
// Formal Repeat Unit Model Ignoring Chain Ends, Resin Grade Is Unspecified
    event.recipes.tfmg.vat_machine_recipe([
        '250x kubejs:epoxy_resin',
        '250x kubejs:salt_solution',
        '250x minecraft:water'
    ], [
        '2x kubejs:bisphenol_a',
        '250x kubejs:epichlorohydrin',
        '250x kubejs:caustic_soda'
    ], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])

// Polyethylene Formation: n C2H4 -> [CH2-CH2]n
// Addition Polymerization, Quantities Represent Repeat Units
    event.recipes.tfmg.vat_machine_recipe(['100x kubejs:molten_polyethylene'], ['200x kubejs:ethylene'], 80)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Polyethylene Formation, Zinc Variant: n C2H4 -> [CH2-CH2]n
// Same Repeat Equation, Returned Zinc Does Not Establish A Suitable Initiator
    event.recipes.tfmg.vat_machine_recipe([
        '100x kubejs:molten_polyethylene',
        'kubejs:zinc_powder'
    ], [
        '200x kubejs:ethylene',
        'kubejs:zinc_powder'
    ], 50)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Polypropylene Formation: n C3H6 -> [CH2-CH(CH3)]n
// Addition Polymerization, Suitable Catalyst Conditions Are Implicit
    event.recipes.tfmg.vat_machine_recipe(['100x kubejs:molten_polypropylene'], ['200x kubejs:propylene'], 120)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Polyvinyl Chloride Production

// Ethylene Dichlorination: C2H4 + Cl2 -> C2H4Cl2
// EDC Is 1,2 Dichloroethane, Iron Catalyst Is Returned
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:edc',
        'kubejs:iron_catalyst'
    ], [
        '1000x kubejs:ethylene',
        '1000x kubejs:chlorine',
        'kubejs:iron_catalyst'
    ], 120)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// EDC Cracking To Vinyl Chloride: C2H4Cl2 -> C2H3Cl + HCl
// EDC Cracking Produces Vinyl Chloride And HCl
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:vinyl_chloride_monomer',
        '500x kubejs:muriatic_acid'
    ], ['500x kubejs:edc'], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// PVC Formation: n C2H3Cl -> [CH2-CHCl]n
// Addition Polymerization, This Equation Does Not Validate The Catalyst System
    event.recipes.tfmg.vat_machine_recipe([
        '1000x kubejs:molten_polyvinyl_chloride',
        'kubejs:sulfur_copper_catalyst'
    ], [
        '1000x kubejs:vinyl_chloride_monomer',
        'kubejs:sulfur_copper_catalyst'
    ], 150)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// PVC Formation, Zinc Variant: n C2H3Cl -> [CH2-CHCl]n
// Same Repeat Equation, This Equation Does Not Validate The Catalyst System
    event.recipes.tfmg.vat_machine_recipe([
        '1000x kubejs:molten_polyvinyl_chloride',
        'kubejs:sulfur_copper_catalyst',
        'kubejs:zinc_powder'
    ], [
        '1000x kubejs:vinyl_chloride_monomer',
        'kubejs:sulfur_copper_catalyst',
        'kubejs:zinc_powder'
    ], 90)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Terephthalic-acid Synthesis: C8H10 + 3 O2 -> C8H6O4 + 2 H2O
// Para Xylene Oxidation, Catalyst Is Returned
    event.recipes.tfmg.vat_machine_recipe([
        'kubejs:terephthalic_acid',
        '250x minecraft:water',
        'kubejs:oxidation_catalyst'
    ], [
        '125x kubejs:paraxylene',
        '750x kubejs:oxygen',
        'kubejs:oxidation_catalyst'
    ], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Ethylene-glycol Aggregate Synthesis: 2 C2H4 + O2 + 2 H2O -> 2 C2H6O2
// Aggregate Ethylene Oxide Formation And Hydration
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:ethylene_glycol',
        'kubejs:silver_catalyst'
    ], [
        '1000x kubejs:ethylene',
        '500x kubejs:oxygen',
        '500x minecraft:water',
        'kubejs:silver_catalyst'
    ], 180)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// PET Formation: n C8H6O4 + n C2H6O2 -> [C10H8O4]n + 2n H2O
// Bulk Condensation Equation Ignores Chain Ends
    event.recipes.tfmg.vat_machine_recipe([
        '250x kubejs:molten_pet',
        '500x minecraft:water'
    ], [
        '2x kubejs:terephthalic_acid',
        '250x kubejs:ethylene_glycol'
    ], 350)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// PET Formation, Larger Batch: n C8H6O4 + n C2H6O2 -> [C10H8O4]n + 2n H2O
// Bulk Condensation Equation Ignores Chain Ends
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:molten_pet',
        '1000x minecraft:water'
    ], [
        '4x kubejs:terephthalic_acid',
        '500x kubejs:ethylene_glycol'
    ], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Byproduct Chemical Processing

// Slurry-oil Coking: Slurry Oil -> Coke + Diesel + Naphtha + Cracked Gas
// Mixture Coking, Feed Composition Is Unspecified
    event.recipes.tfmg.vat_machine_recipe([
        'tfmg:coal_coke_dust',
        '125x kubejs:diesel',
        '125x kubejs:naphtha',
        '250x kubejs:cracked_gas'
    ], ['500x kubejs:slurry_oil'], 300)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Visbreaker-residue Coking: Visbreaker Residue -> Coke + Diesel + Naphtha + Cracked Gas
// Mixture Coking, Feed Composition Is Unspecified
    event.recipes.tfmg.vat_machine_recipe([
        'tfmg:coal_coke_dust',
        '125x kubejs:diesel',
        '125x kubejs:naphtha',
        '250x kubejs:cracked_gas'
    ], ['500x kubejs:visbreaker_residue'], 280)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Pyrolysis Gasoline Hydrogen Treatment And Aromatic Recovery: Pyrolysis Gasoline + H2 -> Benzene + Toluene + Xylenes + Raffinate
// Combined Hydrogen Treatment And Separation, No Unique Molecular Equation
    event.recipes.tfmg.vat_machine_recipe([
        '150x kubejs:benzene',
        '100x kubejs:toluene',
        '100x kubejs:xylene',
        '150x kubejs:raffinate',
        'kubejs:nickel_catalyst'
    ], [
        '450x kubejs:pyrolysis_gasoline',
        '100x kubejs:hydrogen',
        'kubejs:nickel_catalyst'
    ], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)

// Ethane Steam Cracking: C2H6 -> C2H4 + H2
// Steam Is Returned As Diluent
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:ethylene',
        '500x kubejs:hydrogen',
        '100x kubejs:steam'
    ], [
        '500x kubejs:ethane',
        '100x kubejs:steam'
    ], 120)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Toluene Hydrodealkylation: C7H8 + H2 -> C6H6 + CH4
// All Four Reacting Fluids Are Registered Gases And Use Equal Mole Quantities
    event.recipes.tfmg.vat_machine_recipe([
        '200x kubejs:benzene',
        '200x kubejs:methane',
        'kubejs:dehydrogenation_catalyst'
    ], [
        '200x kubejs:toluene',
        '200x kubejs:hydrogen',
        'kubejs:dehydrogenation_catalyst'
    ], 200)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Propane Dehydrogenation: C3H8 -> C3H6 + H2
// Dehydrogenation Catalyst Is Returned
    event.recipes.tfmg.vat_machine_recipe([
        '500x kubejs:propylene',
        '500x kubejs:hydrogen',
        'kubejs:dehydrogenation_catalyst'
    ], [
        '500x kubejs:propane',
        'kubejs:dehydrogenation_catalyst'
    ], 250)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 3)

// Diesel Hydrogen Processing: Diesel + H2 -> Aromatic Solvent + Naphtha
// Mixture Hydrogen Processing, No Unique Balanced Molecular Equation
    event.recipes.tfmg.vat_machine_recipe([
        '300x kubejs:aromatic_solvent',
        '100x kubejs:naphtha',
        'kubejs:nickel_catalyst'
    ], [
        '500x kubejs:diesel',
        '200x kubejs:hydrogen',
        'kubejs:nickel_catalyst'
    ], 220)
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', ['tfmg:mixing'])
        .set('heat_level', 2)
})

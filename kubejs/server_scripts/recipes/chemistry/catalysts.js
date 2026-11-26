// priority: 7899

ServerEvents.recipes(event => {
// Chlorine-Copper Catalyst Preparation: Cu + Cl2 -> CuCl2
// Reference If The Catalyst Represents Copper(II) Chloride
    event.recipes.create.mixing('kubejs:chlorine_copper_catalyst', [powder('copper'), Fluid('250x kubejs:chlorine')]).heated()

// Nickel Catalyst Preparation: Nickel Powder + Alumina -> Supported Nickel Catalyst
// Supported Ni/Al2O3 Assembly, Not A New Molecular Compound
    event.recipes.create.mixing('kubejs:nickel_catalyst', [powder('nickel'), 'kubejs:alumina_powder']).heated()

// Cobalt Catalyst Preparation: Cobalt Powder + Alumina -> Supported Cobalt Catalyst
// Supported Co/Al2O3 Assembly, Activation Is Unspecified
    event.recipes.create.mixing('kubejs:cobalt_catalyst', [powder('cobalt'), 'kubejs:alumina_powder']).heated()

// Iron Catalyst Preparation: Iron Powder + Alumina + Potassium Powder -> Promoted Iron Catalyst
// Supported Iron With Potassium Promoter, Active Phases Are Unspecified
    event.recipes.create
        .mixing('kubejs:iron_catalyst', [powder('iron'), 'kubejs:alumina_powder', 'kubejs:potassium_powder'])
        .heated()

// Platinum Catalyst Preparation: Platinum Powder + Alumina -> Supported Platinum Catalyst
// Supported Pt/Al2O3 Assembly, Not A New Molecular Compound
    event.recipes.create.mixing('kubejs:platinum_catalyst', [powder('platinum'), 'kubejs:alumina_powder']).heated()

// Sulfur-Copper Catalyst Preparation: Copper Powder + Zinc Powder + Sulfur Powder -> Sulfur-copper Catalyst
// Catalyst Composition Is Unspecified, No Unique Molecular Equation
    event.recipes.create
        .mixing('kubejs:sulfur_copper_catalyst', [powder('copper'), powder('zinc'), 'kubejs:sulfur_powder'])
        .heated()

// Dehydrogenation Catalyst Preparation: Iron Oxide + Chromium Oxide -> Mixed-oxide Catalyst
// Mixed Oxide Catalyst Assembly, Exact Oxide Phases Are Unspecified
    event.recipes.create
        .mixing('kubejs:dehydrogenation_catalyst', ['kubejs:iron_oxide_powder', 'kubejs:chromium_oxide_powder'])
        .heated()

// Oxidation Catalyst Preparation: Cobalt Powder + Manganese Powder -> Oxidation Catalyst
// Catalyst Assembly, Active Oxidation States Are Unspecified
    event.recipes.create.mixing('kubejs:oxidation_catalyst', [powder('cobalt'), 'kubejs:manganese_powder']).heated()

// Silver Catalyst Preparation: Silver Powder + Alumina -> Supported Silver Catalyst
// Supported Ag/Al2O3 Assembly, Not A New Molecular Compound
    event.recipes.create.mixing('kubejs:silver_catalyst', [powder('silver'), 'kubejs:alumina_powder']).heated()

// Phosphoric-Acid Catalyst Preparation: Ca3(PO4)2 + 3 H2SO4 -> 2 H3PO4 + 3 CaSO4
// Reference Only If Phosphate Represents Ca3(PO4)2, Sulfate Byproduct Is Omitted
    event.recipes.create
        .mixing('kubejs:phosphoric_acid_catalyst', ['kubejs:phosphate_powder', Fluid('50x kubejs:sulfuric_acid')])
        .heated()

// Zeolite Catalyst Preparation: Zeolite Powder + Alumina -> Zeolite/alumina Catalyst
// Variable Zeolite Composition, Catalyst Assembly Rather Than A Defined Reaction
    event.recipes.create.mixing('kubejs:zeolite_catalyst', ['kubejs:zeolite_powder', 'kubejs:alumina_powder']).heated()

// Alumina Synthesis: 4 Al + 3 O2 -> 2 Al2O3
    event.recipes.create.mixing('kubejs:alumina_powder', [powder('aluminum', 2), Fluid('375x kubejs:oxygen')]).heated()
})

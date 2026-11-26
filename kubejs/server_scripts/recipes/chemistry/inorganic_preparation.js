// priority: 7900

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
    event.recipes.create.mixing('kubejs:pyrite_powder', ['2x kubejs:sulfur_powder', powder('iron')]).heated()

// Caustic-Soda Recovery: NaOH(aq) -> NaOH(s)
// Solvent Evaporation Is Implicit
    event.recipes.create.mixing('kubejs:caustic_soda_powder', Fluid('125x kubejs:caustic_soda')).heated()

// Salt Recovery: Na+(aq) + Cl-(aq) -> NaCl(s)
// Solvent Evaporation Is Implicit
    event.recipes.create.mixing('ratatouille:salt', Fluid('125x kubejs:salt_solution')).heated()

// Soda Recovery: Na2CO3(aq) -> Na2CO3(s)
// Solution Uses 1 mB Per Mol Of Na2CO3, Soda Powder Represents 125 Mol Per Item
// Carrier Water And Solvent Evaporation Are Implicit
    event.recipes.create
        .mixing('kubejs:soda_powder', Fluid('125x kubejs:sodium_carbonate_solution'))
        .heated()
        .id('cwi:mixing/soda_powder_from_sodium_carbonate_solution')

// Sugar Recovery: C12H22O11(aq) -> C12H22O11(s)
// Sucrose Reference Only, Sugar Composition Is Not Defined
    event.recipes.create.mixing('minecraft:sugar', Fluid('125x kubejs:syrup')).heated()

// Nitrate Recovery: Dissolved Nitrate Salt -> Solid Nitrate Salt
// Nitrate Counter Ion Is Unspecified, No Unique Molecular Equation
    event.recipes.create.mixing('tfmg:nitrate_dust', Fluid('125x kubejs:nitrate_solution')).heated()

// Caustic-Soda Dissolution: NaOH(s) -> Na+(aq) + OH-(aq)
    event.recipes.create.mixing(Fluid('125x kubejs:caustic_soda'), [
        'kubejs:caustic_soda_powder',
        Fluid('125x kubejs:distilled_water')
    ])

// Syrup Preparation: C12H22O11(s) -> C12H22O11(aq)
// Sucrose Reference Only, Sugar Composition Is Not Defined
    event.recipes.create.mixing(Fluid('125x kubejs:syrup'), [Fluid('125x kubejs:distilled_water'), 'minecraft:sugar'])

// Salt-Solution Preparation: NaCl(s) -> Na+(aq) + Cl-(aq)
    event.recipes.create.mixing(Fluid('125x kubejs:salt_solution'), [Fluid('125x kubejs:distilled_water'), 'ratatouille:salt'])

// Halite Dissolution: NaCl(s) -> Na+(aq) + Cl-(aq)
    event.recipes.create.mixing(Fluid('125x kubejs:raw_brine'), [Fluid('125x #cwi:water'), 'kubejs:halite_powder'])

// Ferric-Chloride Synthesis: 2 Fe + 3 Cl2 -> 2 FeCl3
    event.recipes.create.mixing(Fluid('125x kubejs:ferric_chloride'), [Fluid('375x kubejs:chlorine'), powder('iron')])

// Nitrate-Solution Preparation: Solid Nitrate Salt -> Dissolved Nitrate Salt
// Nitrate Counter Ion Is Unspecified, No Unique Molecular Equation
    event.recipes.create.mixing(Fluid('125x kubejs:nitrate_solution'), [Fluid('125x kubejs:distilled_water'), 'tfmg:nitrate_dust'])
})

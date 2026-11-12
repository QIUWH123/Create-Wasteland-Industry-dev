// priority: 7897

ServerEvents.recipes(event => {
// Liquid-Air Fractionation: Liquid Air Mixture -> O2(g) + Ar(g) + N2(g)
// Physical Separation, Output Proportions Are Gameplay Values
    event.recipes.tfmg.distillation(
        ['800x kubejs:oxygen', '125x kubejs:argon', '3075x kubejs:nitrogen'],
        ['2000x kubejs:condensed_air']
    )

// Helium Recovery From Natural Gas: Natural Gas Containing Helium -> Helium-depleted Natural Gas + He
// Physical Separation, Natural Gas Composition Is Unspecified
    event.recipes.tfmg.distillation(
        ['1925x kubejs:natural_gas_depleted', '75x kubejs:helium'],
        ['2000x kubejs:natural_gas']
    )

// Condensed Natural Gas Fractionation: Condensed Natural Gas Mixture -> C3H8(g) + C2H6(g) + CH4(g)
// Physical Separation Of A Mixture, Not Molecular Synthesis
    event.recipes.tfmg.distillation(
        ['600x kubejs:propane', '1000x kubejs:ethane', '2400x kubejs:methane'],
        ['2000x kubejs:condensed_natural_gas']
    )
})

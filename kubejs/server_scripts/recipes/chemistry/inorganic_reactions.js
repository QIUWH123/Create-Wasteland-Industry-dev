// priority: 7893

ServerEvents.recipes(event => {
// Hydrogen-Chloride Preparation: NaCl + H2SO4 -> NaHSO4 + HCl
    event.recipes.tfmg
        .vat_machine_recipe(
            ['125x kubejs:muriatic_acid', 'kubejs:sodium_bisulfate_powder'],
            ['ratatouille:salt', '125x kubejs:sulfuric_acid']
        )
        .processingTime(90)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])

// Deacon Chlorine Recovery: 4 HCl + O2 -> 2 Cl2 + 2 H2O
// Overall Deacon Reaction, Copper Catalyst Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            ['kubejs:chlorine_copper_catalyst', '1000x kubejs:chlorine', '500x minecraft:water'],
            ['kubejs:chlorine_copper_catalyst', '1000x kubejs:muriatic_acid', '500x kubejs:oxygen']
        )
        .processingTime(60)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])

// Deacon Chlorine Recovery, Larger Batch: 4 HCl + O2 -> 2 Cl2 + 2 H2O
// Overall Deacon Reaction, Copper Catalyst Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            ['kubejs:chlorine_copper_catalyst', '4000x kubejs:chlorine', '2000x minecraft:water'],
            ['kubejs:chlorine_copper_catalyst', '4000x kubejs:muriatic_acid', '2000x kubejs:oxygen']
        )
        .processingTime(100)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])

// Haber Ammonia Synthesis: N2 + 3 H2 <=> 2 NH3
// Iron Catalyst Is Returned
    event.recipes.tfmg
        .vat_machine_recipe(
            ['400x kubejs:ammonia', 'kubejs:iron_catalyst'],
            ['kubejs:iron_catalyst', '200x kubejs:nitrogen', '600x kubejs:hydrogen']
        )
        .processingTime(240)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])

// Haber Ammonia Synthesis, Two Catalyst Items: N2 + 3 H2 <=> 2 NH3
// Extra Catalyst Changes Duration, Not Stoichiometry
    event.recipes.tfmg
        .vat_machine_recipe(
            ['400x kubejs:ammonia', 'kubejs:iron_catalyst', 'kubejs:iron_catalyst'],
            ['kubejs:iron_catalyst', 'kubejs:iron_catalyst', '200x kubejs:nitrogen', '600x kubejs:hydrogen']
        )
        .processingTime(120)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])

// Ostwald Nitric-Acid Synthesis: NH3 + 2 O2 -> HNO3 + H2O
// Overall Ostwald Route, Oxidation And Absorption Stages Are Combined
    event.recipes.tfmg
        .vat_machine_recipe(
            ['50x kubejs:nitric_acid', '50x minecraft:water', 'kubejs:platinum_catalyst'],
            ['100x kubejs:ammonia', '200x kubejs:oxygen', 'kubejs:platinum_catalyst']
        )
        .processingTime(100)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
})

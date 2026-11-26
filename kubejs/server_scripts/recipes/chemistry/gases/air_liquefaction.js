// priority: 7891

ServerEvents.recipes(event => {
// Air Liquefaction: Air(g) -> Liquid Air
// Mixture Phase Change, Blue Ice Represents Fictional Cryogenic Cooling
    event.recipes.tfmg
        .vat_machine_recipe(
            [Fluid('500x kubejs:condensed_air'), 'minecraft:ice'],
            ['minecraft:blue_ice', Fluid('1000x kubejs:air')]
        )
        .processingTime(200)
        .allowVatTypes(['tfmg:steel', 'tfmg:fireproof'])
})

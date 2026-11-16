// priority: 7891

ServerEvents.recipes(event => {
// Air Liquefaction: Air(g) -> Liquid Air
// Mixture Phase Change, Blue Ice Represents Fictional Cryogenic Cooling
    event.recipes.tfmg
        .vat_machine_recipe(
            ['500x kubejs:condensed_air', 'minecraft:ice'],
            ['minecraft:blue_ice', '1000x kubejs:air'],
            200
        )
        .set('min_size', 1)
        .set('allowed_vat_types', ['tfmg:steel', 'tfmg:fireproof'])
        .set('machines', [])
})

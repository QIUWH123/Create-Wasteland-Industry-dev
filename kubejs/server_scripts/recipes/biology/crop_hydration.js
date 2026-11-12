// priority: 7294

ServerEvents.recipes(event => {
    const hasBiomancy = Platform.isLoaded('biomancy')

// Mixing

    event.recipes.create
        .mixing('minecraft:wheat_seeds', ['50x #cwi:water', 'kubejs:dry_wheat_seeds'])
        .processingTime(200)
    event.recipes.create
        .mixing('minecraft:melon_seeds', ['50x #cwi:water', 'kubejs:dry_melon_seeds'])
        .processingTime(200)
    event.recipes.create
        .mixing('minecraft:pumpkin_seeds', ['50x #cwi:water', 'kubejs:dry_pumpkin_seeds'])
        .processingTime(200)
    event.recipes.create
        .mixing('minecraft:beetroot_seeds', ['50x #cwi:water', 'kubejs:dry_beetroot_seeds'])
        .processingTime(200)
    event.recipes.create
        .mixing('farmersdelight:tomato_seeds', ['50x #cwi:water', 'kubejs:dry_tomato_seeds'])
        .processingTime(200)
    event.recipes.create
        .mixing('farmersdelight:cabbage_seeds', ['50x #cwi:water', 'kubejs:dry_cabbage_seeds'])
        .processingTime(200)

    event.recipes.create.mixing('farmersdelight:organic_compost', [
        '2x ratatouille:compost_residue',
        'minecraft:dirt',
        '250x minecraft:water'
    ])
    if (hasBiomancy)
        event.recipes.create.mixing('3x minecraft:bone_meal', ['2x kubejs:bone_powder', 'biomancy:stone_powder'])
})

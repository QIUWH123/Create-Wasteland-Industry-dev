// priority: 9692

ServerEvents.recipes(event => {
    const hasGeodePlus = Platform.isLoaded('geode_plus')

// Sandpaper Polishing
    event.recipes.create.sandpaper_polishing('kubejs:polished_sealed_wood', 'kubejs:sealed_wood')
    if (hasGeodePlus)
        event.recipes.create.sandpaper_polishing('minecraft:quartz_block', 'geode_plus:nether_quartz_crystal_block')
})

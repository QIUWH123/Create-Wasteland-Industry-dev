// priority: 8693

// Keep Native Silk Touch And Fortune Rules While Replacing The Default Amethyst Product
LootJS.modifiers(event => {
    global.crystalFamilies.forEach(family => {
        event
            .addBlockModifier(family.stages[3])
            .replaceLoot('minecraft:amethyst_shard', family.shard, true)
    })
})

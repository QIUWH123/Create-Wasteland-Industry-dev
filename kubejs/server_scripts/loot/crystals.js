// priority: 8693

// Replace The Shard Drop While Preserving Silk Touch And Fortune Rules
LootJS.modifiers(event => {
    global.crystalFamilies.forEach(family => {
        event
            .addBlockModifier(family.stages[3])
            .replaceLoot('minecraft:amethyst_shard', family.shard, true)
    })
})

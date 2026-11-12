// priority: 8694

// Generated Ore Loot

LootJS.modifiers(event => {
// OreTypeLoot

    global.oreTypes.forEach(([oreVariants, dropOreId, crushedOreId, powderOreId, isMore]) => {
        const dropCounts = isMore ? 3 : 2

        Object.values(global.variantSettings).forEach(ore => {
            const type = ore.type
            if (oreVariants[type]) {
                let builder = event.addBlockModifier(oreVariants[type])

                builder.dropExperience(0)
                builder.removeLoot(oreVariants[type])
                builder.removeLoot(dropOreId)

                for (let i = 0; i < dropCounts; i++) {
                    builder.addLoot(dropOreId)
                }

                builder.group(extraOre => {
                    extraOre
                        .randomChance(ore.dropChance)
                        .addLoot(dropOreId)
                        .group(firstDust => {
                            firstDust
                                .randomChance(0.35)
                                .addLoot(ore.dust)
                                .group(secondDust => {
                                    secondDust.randomChance(0.25).addLoot(ore.dust)
                                })
                        })
                })
            }
        })
    })

    Object.values(global.compoundOreTypes).forEach(ore => {
        const oreId = `${ore.mod}:${ore.realId}`
        const depositOreId = `kubejs:${ore.id}_deposit`

        event
            .addBlockModifier(depositOreId)
            .replaceLoot(depositOreId, oreId)
            .addLoot(oreId)
            .addLoot(oreId)
            .group(bonus1 => {
                bonus1.randomChance(0.5).addLoot(oreId)
            })
    })

// Additional Fix

    event.addBlockModifier('minecraft:redstone_ore').removeLoot('minecraft:redstone')
    event.addBlockModifier('minecraft:deepslate_redstone_ore').removeLoot('minecraft:redstone')
})

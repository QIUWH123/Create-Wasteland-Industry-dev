// priority: 8696

// Ash Stone Ore Loot

LootJS.modifiers(event => {
// Blocks: Dark Ash Stone Quartz

    event
        .addBlockModifier('kubejs:dark_ash_stone_quartz')
        .replaceLoot('kubejs:dark_ash_stone_quartz', 'kubejs:dark_ash')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.9))
                .addLoot('kubejs:dark_ash')
                .group(bonus2 => {
                    bonus2.matchCustomCondition(linearLootingChance(0.5)).addLoot('kubejs:dark_ash')
                })
        })

    event
        .addBlockModifier('kubejs:dark_ash_stone_quartz')
        .addLoot('minecraft:quartz')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.3)).addLoot('minecraft:quartz')
        })

    event
        .addBlockModifier('kubejs:dark_ash_stone_quartz')
        .matchCustomCondition(linearLootingChance(0.5))
        .addLoot('kubejs:quartz_powder')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.3)).addLoot('kubejs:quartz_powder')
        })

// Blocks: Dark Ash Stone Coal

    event
        .addBlockModifier('kubejs:dark_ash_stone_coal')
        .replaceLoot('kubejs:dark_ash_stone_coal', 'kubejs:dark_ash')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.9))
                .addLoot('kubejs:dark_ash')
                .group(bonus2 => {
                    bonus2.matchCustomCondition(linearLootingChance(0.5)).addLoot('kubejs:dark_ash')
                })
        })

    event
        .addBlockModifier('kubejs:dark_ash_stone_coal')
        .addLoot('minecraft:coal')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.3)).addLoot('minecraft:coal')
        })

    event
        .addBlockModifier('kubejs:dark_ash_stone_coal')
        .matchCustomCondition(linearLootingChance(0.5))
        .addLoot('kubejs:coal_powder')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.3)).addLoot('kubejs:coal_powder')
        })
})

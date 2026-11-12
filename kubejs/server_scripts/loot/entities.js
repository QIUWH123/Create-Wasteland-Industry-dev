// priority: 8699

// Independent Entity Loot Groups

LootJS.modifiers(event => {
// Entity: Squid

    event
        .addTableModifier('minecraft:entities/squid')
        .removeLoot('minersdelight:squid')
        .addLoot('minersdelight:squid')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.9))
                .addLoot('minersdelight:tentacles')
                .group(bonus2 => {
                    bonus2
                        .matchCustomCondition(linearLootingChance(0.7))
                        .addLoot('minersdelight:tentacles')
                        .group(bonus3 => {
                            bonus3
                                .matchCustomCondition(linearLootingChance(0.5))
                                .addLoot('minersdelight:tentacles')
                                .group(bonus4 => {
                                    bonus4
                                        .matchCustomCondition(linearLootingChance(0.3))
                                        .addLoot('minersdelight:tentacles')
                                })
                        })
                })
        })

    event
        .addTableModifier('minecraft:entities/squid')
        .matchMainHand('#farmersdelight:tools/knives')
        .matchCustomCondition(linearLootingChance(0.9))
        .addLoot('minersdelight:tentacles')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.7))
                .addLoot('minersdelight:tentacles')
                .group(bonus2 => {
                    bonus2
                        .matchCustomCondition(linearLootingChance(0.5))
                        .addLoot('minersdelight:tentacles')
                        .group(bonus3 => {
                            bonus3.matchCustomCondition(linearLootingChance(0.3)).addLoot('minersdelight:tentacles')
                        })
                })
        })

// Entity: Glow Squid

    event
        .addTableModifier('minecraft:entities/glow_squid')
        .matchCustomCondition(linearLootingChance(0.9))
        .addLoot('minersdelight:tentacles')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.7))
                .addLoot('minersdelight:tentacles')
                .group(bonus2 => {
                    bonus2
                        .matchCustomCondition(linearLootingChance(0.5))
                        .addLoot('minersdelight:tentacles')
                        .group(bonus3 => {
                            bonus3.matchCustomCondition(linearLootingChance(0.3)).addLoot('minersdelight:tentacles')
                        })
                })
        })

    event
        .addTableModifier('minecraft:entities/glow_squid')
        .matchMainHand('#farmersdelight:tools/knives')
        .matchCustomCondition(linearLootingChance(0.9))
        .addLoot('minersdelight:tentacles')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.7))
                .addLoot('minersdelight:tentacles')
                .group(bonus2 => {
                    bonus2
                        .matchCustomCondition(linearLootingChance(0.5))
                        .addLoot('minersdelight:tentacles')
                        .group(bonus3 => {
                            bonus3.matchCustomCondition(linearLootingChance(0.3)).addLoot('minersdelight:tentacles')
                        })
                })
        })

// Entity: Silverfish

    event
        .addTableModifier('minecraft:entities/silverfish')
        .removeLoot('minersdelight:silverfish_eggs')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.5)).addLoot('minersdelight:silverfish_eggs')
        })

    event
        .addTableModifier('minecraft:entities/silverfish')
        .matchMainHand('#farmersdelight:tools/knives')
        .matchCustomCondition(linearLootingChance(0.7))
        .addLoot('minersdelight:silverfish_eggs')

// Entity: Spider

    event
        .addTableModifier('minecraft:entities/spider')
        .removeLoot('minersdelight:arthropod')
        .removeLoot('minecraft:spider_eye')
        .removeLoot('minecraft:string')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.3)).addLoot('minecraft:spider_eye')
        })

    event
        .addTableModifier('minecraft:entities/spider')
        .addLoot('minecraft:string')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.7)).addLoot('minecraft:string')
        })

    event
        .addTableModifier('minecraft:entities/spider')
        .matchMainHand('#farmersdelight:tools/knives')
        .matchCustomCondition(linearLootingChance(0.7))
        .addLoot('minecraft:string')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.7)).addLoot('minecraft:string')
        })

// Entity: Cave Spider

    event
        .addTableModifier('minecraft:entities/cave_spider')
        .removeLoot('minersdelight:arthropod')
        .removeLoot('minecraft:spider_eye')
        .removeLoot('minecraft:string')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.3)).addLoot('minecraft:spider_eye')
        })

    event
        .addTableModifier('minecraft:entities/cave_spider')
        .addLoot('minecraft:string')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.7)).addLoot('minecraft:string')
        })

    event
        .addTableModifier('minecraft:entities/cave_spider')
        .matchMainHand('#farmersdelight:tools/knives')
        .matchCustomCondition(linearLootingChance(0.7))
        .addLoot('minecraft:string')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.7)).addLoot('minecraft:string')
        })

// Entity: Bat

    event
        .addTableModifier('minecraft:entities/bat')
        .removeLoot('minersdelight:bat_wing')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.7)).addLoot('minersdelight:bat_wing')
        })

    event
        .addTableModifier('minecraft:entities/bat')
        .matchMainHand('#farmersdelight:tools/knives')
        .matchCustomCondition(linearLootingChance(0.7))
        .addLoot('minersdelight:bat_wing')
})

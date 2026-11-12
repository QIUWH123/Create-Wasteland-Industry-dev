// priority: 8698

// Natural Block Loot

LootJS.modifiers(event => {
// Blocks: Dead Leaves

    event
        .addBlockModifier('kubejs:dead_leaves')
        .replaceLoot('kubejs:dead_leaves', 'minecraft:stick')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.7))
                .addLoot('minecraft:stick')
                .group(bonus2 => {
                    bonus2
                        .matchCustomCondition(linearLootingChance(0.7))
                        .addLoot('minecraft:stick')
                        .group(bonus3 => {
                            bonus3.matchCustomCondition(linearLootingChance(0.5)).addLoot('minecraft:stick')
                        })
                })
        })

// Blocks: Stone Variants (Replace With Cobbled)

    event.addBlockModifier('minecraft:granite').replaceLoot('minecraft:granite', 'kubejs:cobbled_granite')

    event.addBlockModifier('minecraft:granite').replaceLoot('minecraft:granite', 'kubejs:cobbled_granite')

    event.addBlockModifier('minecraft:diorite').replaceLoot('minecraft:diorite', 'kubejs:cobbled_diorite')

    event.addBlockModifier('minecraft:andesite').replaceLoot('minecraft:andesite', 'kubejs:cobbled_andesite')

    event.addBlockModifier('minecraft:basalt').replaceLoot('minecraft:basalt', 'kubejs:cobbled_basalt')

    event.addBlockModifier('kubejs:claystone').replaceLoot('kubejs:claystone', 'kubejs:cobbled_claystone')

    event.addBlockModifier('kubejs:schist').replaceLoot('kubejs:schist', 'kubejs:cobbled_schist')

    event.addBlockModifier('kubejs:gneiss').replaceLoot('kubejs:gneiss', 'kubejs:cobbled_gneiss')

    event.addBlockModifier('kubejs:rhyolite').replaceLoot('kubejs:rhyolite', 'kubejs:cobbled_rhyolite')

    event.addBlockModifier('kubejs:shale').replaceLoot('kubejs:shale', 'kubejs:cobbled_shale')

    event.addBlockModifier('kubejs:conglomerate').replaceLoot('kubejs:conglomerate', 'kubejs:cobbled_conglomerate')

    event.addBlockModifier('kubejs:phyllite').replaceLoot('kubejs:phyllite', 'kubejs:cobbled_phyllite')

    event.addBlockModifier('kubejs:quartzite').replaceLoot('kubejs:quartzite', 'kubejs:cobbled_quartzite')

    event
        .addBlockModifier('kubejs:crystalized_phyllite')
        .replaceLoot('kubejs:crystalized_phyllite', 'kubejs:cobbled_phyllite')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.3)).addLoot('kubejs:crystallum_coccus')
        })

    event
        .addBlockModifier('kubejs:quartzite_deepslate')
        .replaceLoot('minecraft:deepslate', 'minecraft:cobbled_deepslate')
        .group(bonus1 => {
            bonus1.matchCustomCondition(linearLootingChance(0.5)).addLoot('kubejs:quartzite_powder')
        })

// Blocks: Ashen Depleted Dirt

    event
        .addBlockModifier('kubejs:ashen_depleted_dirt')
        .replaceLoot('kubejs:ashen_depleted_dirt', 'kubejs:depleted_dirt')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.7))
                .addLoot('kubejs:dark_ash')
                .group(bonus2 => {
                    bonus2.matchCustomCondition(linearLootingChance(0.5)).addLoot('kubejs:dark_ash')
                })
        })

// Blocks: Ash Dirt

    event
        .addBlockModifier('kubejs:ash_dirt')
        .replaceLoot('kubejs:ash_dirt', 'kubejs:dark_ash')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.9))
                .addLoot('kubejs:dark_ash')
                .group(bonus2 => {
                    bonus2
                        .matchCustomCondition(linearLootingChance(0.7))
                        .addLoot('kubejs:dark_ash')
                        .group(bonus3 => {
                            bonus3.matchCustomCondition(linearLootingChance(0.5)).addLoot('kubejs:dark_ash')
                        })
                })
        })

// Blocks: Ash Stone

    event
        .addBlockModifier('kubejs:ash_stone')
        .replaceLoot('kubejs:ash_stone', 'kubejs:ash')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.9))
                .addLoot('kubejs:ash')
                .group(bonus2 => {
                    bonus2
                        .matchCustomCondition(linearLootingChance(0.7))
                        .addLoot('kubejs:ash')
                        .group(bonus3 => {
                            bonus3.matchCustomCondition(linearLootingChance(0.5)).addLoot('kubejs:ash')
                        })
                })
        })

// Blocks: Dark Ash Stone

    event
        .addBlockModifier('kubejs:dark_ash_stone')
        .replaceLoot('kubejs:dark_ash_stone', 'kubejs:dark_ash')
        .group(bonus1 => {
            bonus1
                .matchCustomCondition(linearLootingChance(0.9))
                .addLoot('kubejs:dark_ash')
                .group(bonus2 => {
                    bonus2
                        .matchCustomCondition(linearLootingChance(0.7))
                        .addLoot('kubejs:dark_ash')
                        .group(bonus3 => {
                            bonus3.matchCustomCondition(linearLootingChance(0.5)).addLoot('kubejs:dark_ash')
                        })
                })
        })
})

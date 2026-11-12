// priority: 8796

// Empty Chest Loot

LootJS.modifiers(event => {
    event
        .addTableModifier('cwi:chests/empty')
        .group(group => {
            group.rolls(2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry(LootEntry.alternative(LootEntry.of('kubejs:dark_ash').matchBiome(DARK_ASH_BIOMES), ash))
                pool.apply(functions => {
                    functions.setCount([2, 5])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('createdieselgenerators:wood_chip')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:stick')
                pool.apply(functions => {
                    functions.setCount([2, 5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.08)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:bone')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.08)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry(boneFragments)
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.05)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:rotten_flesh')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.05)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:flint')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.04)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:clay_ball')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.03)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('kubejs:glass_powder')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:paper')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.005)
            group.pool(pool => {
                pool.rolls(1)
                POTTERY_SHERDS.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.002)
            group.pool(pool => {
                pool.rolls(1)
                SMITHING_TEMPLATES.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
})

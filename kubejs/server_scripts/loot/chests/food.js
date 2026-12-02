// priority: 8799

// Roll Each Group Independently And Apply Count And Damage Within Its Own Pool

LootJS.modifiers(event => {
    event
        .addTableModifier('cwi:chests/food/rich')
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
                pool.addEntry('minersdelight:cave_carrot')
                pool.apply(functions => {
                    functions.setCount([4, 9])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:baked_cave_carrot')
                pool.apply(functions => {
                    functions.setCount([3, 7])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:nutritional_bar')
                pool.apply(functions => {
                    functions.setCount([2, 5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:crunchy_bar')
                pool.apply(functions => {
                    functions.setCount([2, 5])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:insect_stew_cup')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:cooked_arthropod')
                pool.apply(functions => {
                    functions.setCount([1, 4])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:honey_bottle')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.4)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:glass_bottle')
                pool.apply(functions => {
                    functions.setCount([1, 5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:dried_kelp')
                pool.apply(functions => {
                    functions.setCount([1, 5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.75)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:bone')
                pool.apply(functions => {
                    functions.setCount([1, 5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:paper')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('kubejs:net')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.01)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:name_tag')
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

    event
        .addTableModifier('cwi:chests/food/normal')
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
                pool.addEntry('minersdelight:cave_carrot')
                pool.apply(functions => {
                    functions.setCount([3, 7])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:baked_cave_carrot')
                pool.apply(functions => {
                    functions.setCount([2, 5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:arthropod')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.4)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:cooked_arthropod')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:silverfish_eggs')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:bone')
                pool.apply(functions => {
                    functions.setCount([2, 5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:rotten_flesh')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:dried_kelp')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:spider_eye')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.4)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:glass_bottle')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.15)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:leather')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.15)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:feather')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:string')
                pool.apply(functions => {
                    functions.setCount([1, 3])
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
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('kubejs:net')
                pool.apply(functions => {
                    functions.setCount([1, 3])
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

    event
        .addTableModifier('cwi:chests/food/poor')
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
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:cave_carrot')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:baked_cave_carrot')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.6)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:arthropod')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:cooked_arthropod')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:silverfish_eggs')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:bone')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:rotten_flesh')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:spider_eye')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:string')
                pool.apply(functions => {
                    functions.setCount([1, 2])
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
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('kubejs:net')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
})

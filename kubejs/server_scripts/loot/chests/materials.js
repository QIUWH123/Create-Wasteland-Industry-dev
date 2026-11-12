// priority: 8798

// Material Chest Loot

LootJS.modifiers(event => {
    event
        .addTableModifier('cwi:chests/material/rich')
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
            group.randomChance(0.8)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('tfmg:rebar')
                pool.apply(functions => {
                    functions.setCount([4, 8])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.8)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('tfmg:synthetic_string')
                pool.apply(functions => {
                    functions.setCount([3, 7])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.6)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('kubejs:rubber')
                pool.apply(functions => {
                    functions.setCount([3, 7])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.4)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('create:shaft')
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
                pool.addEntry('kubejs:synthetic_feather')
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
                pool.addEntry('create:belt_connector')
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
                pool.addEntry('tfmg:steel_pipe')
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
                pool.addEntry('tfmg:slag')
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
                pool.addEntry('tfmg:cinderblock')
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
                GRENADE.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.003)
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
            group.randomChance(0.005)
            group.pool(pool => {
                pool.rolls(1)
                SMITHING_TEMPLATES.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })

    event
        .addTableModifier('cwi:chests/material/normal')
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
            group.randomChance(0.6)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('tfmg:rebar')
                pool.apply(functions => {
                    functions.setCount([3, 6])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('tfmg:synthetic_string')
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
                pool.addEntry('kubejs:rubber')
                pool.apply(functions => {
                    functions.setCount([2, 5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.4)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('create:shaft')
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
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('kubejs:synthetic_feather')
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
                pool.addEntry('create:belt_connector')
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
                pool.addEntry('tfmg:steel_pipe')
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
                pool.addEntry('tfmg:slag')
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
                pool.addEntry('tfmg:cinderblock')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.003)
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
            group.randomChance(0.005)
            group.pool(pool => {
                pool.rolls(1)
                SMITHING_TEMPLATES.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })

    event
        .addTableModifier('cwi:chests/material/poor')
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
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('tfmg:rebar')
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
                pool.addEntry('tfmg:synthetic_string')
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
                pool.addEntry('kubejs:rubber')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('create:shaft')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('tfmg:cinderblock')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('tfmg:slag')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.05)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:silverfish_eggs')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.003)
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
            group.randomChance(0.001)
            group.pool(pool => {
                pool.rolls(1)
                SMITHING_TEMPLATES.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
})

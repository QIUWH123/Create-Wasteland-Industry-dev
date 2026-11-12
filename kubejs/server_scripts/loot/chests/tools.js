// priority: 8797

// Tool Chest Loot

LootJS.modifiers(event => {
    event
        .addTableModifier('cwi:chests/tool/rich')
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
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry(ingot('rusted_iron'))
                pool.apply(functions => {
                    functions.setCount([3, 7])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry(nugget('rusted_iron'))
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
                pool.addEntry(rod('rusted_iron'))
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
                pool.addEntry(wire('rusted_iron'))
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                POLISH_EQUIPMENTS.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.3, 0.7])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                BOWS.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.damage([0.2, 0.8])
                    functions.setCount([13, 37])
                })
            })
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:arrow')
                pool.apply(functions => {
                    functions.setCount([13, 37])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.4)
            group.pool(pool => {
                pool.rolls(1)
                SWORDS_RICH.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.2, 0.6])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                AXES_RICH.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.2, 0.6])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.4)
            group.pool(pool => {
                pool.rolls(1)
                PICKAXES_RICH.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.2, 0.6])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                SHOVELS_RICH.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.2, 0.6])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.1)
            group.pool(pool => {
                pool.rolls(1)
                HOES_RICH.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.2, 0.6])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:flint_and_steel')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.4, 0.8])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:shield')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.4, 0.8])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:bucket')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.03)
            group.pool(pool => {
                pool.rolls(1)
                SMITHING_TEMPLATES.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })

    event
        .addTableModifier('cwi:chests/tool/normal')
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
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry(ingot('rusted_iron'))
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry(nugget('rusted_iron'))
                pool.apply(functions => {
                    functions.setCount([1, 4])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry(rod('rusted_iron'))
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
                pool.addEntry(wire('rusted_iron'))
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                POLISH_EQUIPMENTS.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                BOWS.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.damage([0.1, 0.7])
                    functions.setCount([3, 23])
                })
            })
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:arrow')
                pool.apply(functions => {
                    functions.setCount([3, 23])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                SWORDS_NORMAL.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.5])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                AXES_NORMAL.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                PICKAXES_NORMAL.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                SHOVELS_NORMAL.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.1)
            group.pool(pool => {
                pool.rolls(1)
                HOES_NORMAL.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:flint_and_steel')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.8])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:bucket')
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
        .addTableModifier('cwi:chests/tool/poor')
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
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry(ingot('rusted_iron'))
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry(nugget('rusted_iron'))
                pool.apply(functions => {
                    functions.setCount([1, 5])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                SWORDS_POOR.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.3])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                AXES_POOR.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                PICKAXES_POOR.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.3)
            group.pool(pool => {
                pool.rolls(1)
                SHOVELS_POOR.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.1)
            group.pool(pool => {
                pool.rolls(1)
                HOES_POOR.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.1, 0.3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.1)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:flint_and_steel')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                    functions.damage([0.05, 0.2])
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

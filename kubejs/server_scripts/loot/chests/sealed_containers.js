// priority: 8794

// Sealed Container Loot

LootJS.modifiers(event => {
    event
        .addTableModifier('cwi:chests/sealed/food')
        .group(group => {
            group.rolls(2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:nutritional_bar')
                pool.apply(functions => {
                    functions.setCount([2, 5])
                })
            })
        })
        .group(group => {
            group.rolls(2)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minersdelight:crunchy_bar')
                pool.apply(functions => {
                    functions.setCount([2, 5])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.7)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:honey_bottle')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.7)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:dried_kelp')
                pool.apply(functions => {
                    functions.setCount([1, 4])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:egg')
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
                pool.addEntry('minersdelight:insect_stew_cup')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })
        .group(group => {
            group.rolls(2)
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
            group.randomChance(0.4)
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
            group.randomChance(0.4)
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
                pool.addEntry('minecraft:name_tag')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })

    event
        .addTableModifier('cwi:chests/sealed/electronics')
    // .Group(Group => {
    // group.rolls(2)
    // group.pool(Pool => {
    // pool.rolls(1)
    // pool.addEntry('create_new_age:copper_wire')
    // pool.apply(Functions => {
    // functions.setCount([1, 4])
    // })
    // })
    // })
    // .Group(Group => {
    // group.rolls(1)
    // group.randomChance(0.6)
    // group.pool(Pool => {
    // pool.rolls(1)
    // pool.addEntry('create_new_age:overcharged_golden_wire')
    // pool.apply(Functions => {
    // functions.setCount([1, 2])
    // })
    // })
    // })
    // .Group(Group => {
    // group.rolls(1)
    // group.randomChance(0.6)
    // group.pool(Pool => {
    // pool.rolls(1)
    // pool.addEntry('create_new_age:overcharged_iron_wire')
    // pool.apply(Functions => {
    // functions.setCount([1, 2])
    // })
    // })
    // })
    // .Group(Group => {
    // group.rolls(1)
    // group.randomChance(0.4)
    // group.pool(Pool => {
    // pool.rolls(1)
    // pool.addEntry('create_new_age:overcharged_diamond_wire')
    // pool.apply(Functions => {
    // functions.setCount([1, 1])
    // })
    // })
    // })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.6)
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
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('create:cogwheel')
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
                pool.addEntry('tfmg:steel_cogwheel')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.5)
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
            group.randomChance(0.5)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('kubejs:rubber')
                pool.apply(functions => {
                    functions.setCount([1, 3])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.6)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('kubejs:redstone')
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
                pool.addEntry('tfmg:screw')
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
                pool.addEntry('create:empty_schematic')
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
                pool.addEntry('create:schematic_and_quill')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.4)
            group.pool(pool => {
                pool.rolls(1)
                pool.addEntry('minecraft:paper')
                pool.apply(functions => {
                    functions.setCount([1, 2])
                })
            })
        })

    event
        .addTableModifier('cwi:chests/sealed/collectibles')
        .group(group => {
            group.rolls(1)
            group.randomChance(0.15)
            group.pool(pool => {
                pool.rolls(1)
                SMITHING_TEMPLATES.forEach(entry => pool.addEntry(entry))
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
        .group(group => {
            group.rolls(1)
            group.randomChance(0.25)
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
            group.randomChance(0.2)
            group.pool(pool => {
                pool.rolls(1)
                BANNER_PATTERNS.forEach(entry => pool.addEntry(entry))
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
                pool.addEntry('minecraft:name_tag')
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
                pool.addEntry('minecraft:bell')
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
                pool.addEntry('minecraft:nautilus_shell')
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
                pool.addEntry('minecraft:painting')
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
                pool.addEntry('minecraft:flower_pot')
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
                pool.addEntry('minecraft:candle')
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
                pool.addEntry('minecraft:paper')
                pool.apply(functions => {
                    functions.setCount([1, 1])
                })
            })
        })
})

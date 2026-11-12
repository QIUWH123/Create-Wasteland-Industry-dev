// priority: 7000

ServerEvents.recipes(event => {
// Reinforced Ash Brick

    event.recipes.create
        .item_application()
        .blockInput('kubejs:reinforced_ash_brick')
        .heldItem('#minecraft:pickaxes')
        .keepBlock()
        .damageHeldItem(1)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 7,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .actions([{ type: 'set_block', block: 'kubejs:ash_brick_base', copy_properties: false }])
        .id('cwi:item_application/ash_brick_base_from_reinforced_ash_brick_with_pickaxe')

    event.recipes.create
        .item_application()
        .blockInput('kubejs:reinforced_ash_brick')
        .heldItem('#minecraft:shovels')
        .keepBlock()
        .damageHeldItem(1)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 7,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .actions([{ type: 'set_block', block: 'kubejs:ash_brick_base', copy_properties: false }])
        .id('cwi:item_application/ash_brick_base_from_reinforced_ash_brick_with_shovel')

    event.recipes.create
        .item_application()
        .blockInput('kubejs:reinforced_ash_brick')
        .heldItem('minecraft:flint')
        .keepBlock()
        .consumeHeldItem(1)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 3,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 2, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .actions([{ type: 'damage_player', amount: 1.0 }])
        .actions([
            {
                type: 'if',
                chance: 0.87,
                then: [
                    { type: 'set_block', block: 'kubejs:ash_brick_base', copy_properties: false },
                    {
                        type: 'particle',
                        id: 'minecraft:falling_dust',
                        block: 'minecraft:gravel',
                        count: 4,
                        dx: 0.4,
                        dy: 0.3,
                        dz: 0.4,
                        speed: 0.03
                    },
                    { type: 'particle', id: 'minecraft:smoke', count: 3, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 }
                ]
            }
        ])
        .id('cwi:item_application/ash_brick_base_from_reinforced_ash_brick_with_flint')

// Ash Brick Base

    event.recipes.create
        .item_application()
        .blockInput('kubejs:ash_brick_base')
        .heldItem('#minecraft:pickaxes')
        .keepBlock()
        .damageHeldItem(1)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 7,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .actions([{ type: 'set_block', block: 'kubejs:incomplete_furnace', copy_properties: false }])
        .id('cwi:item_application/incomplete_furnace_from_ash_brick_base_with_pickaxe')

    event.recipes.create
        .item_application()
        .blockInput('kubejs:ash_brick_base')
        .heldItem('#minecraft:shovels')
        .keepBlock()
        .damageHeldItem(2)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 7,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .actions([{ type: 'set_block', block: 'kubejs:incomplete_furnace', copy_properties: false }])
        .id('cwi:item_application/incomplete_furnace_from_ash_brick_base_with_shovel')

    event.recipes.create
        .item_application()
        .blockInput('kubejs:ash_brick_base')
        .heldItem('minecraft:flint')
        .keepBlock()
        .consumeHeldItem(1)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 3,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 2, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .actions([{ type: 'damage_player', amount: 1.0 }])
        .actions([
            {
                type: 'if',
                chance: 0.87,
                then: [
                    { type: 'set_block', block: 'kubejs:incomplete_furnace', copy_properties: false },
                    {
                        type: 'particle',
                        id: 'minecraft:falling_dust',
                        block: 'minecraft:gravel',
                        count: 4,
                        dx: 0.4,
                        dy: 0.3,
                        dz: 0.4,
                        speed: 0.03
                    },
                    { type: 'particle', id: 'minecraft:smoke', count: 3, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 }
                ]
            }
        ])
        .id('cwi:item_application/incomplete_furnace_from_ash_brick_base_with_flint')

// Incomplete Furnace

    event.recipes.create
        .item_application()
        .blockInput('kubejs:incomplete_furnace')
        .heldItem('#minecraft:pickaxes')
        .keepBlock()
        .damageHeldItem(1)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 7,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .actions([{ type: 'set_block', block: 'minecraft:furnace[lit=false]', copy_properties: false }])
        .id('cwi:item_application/furnace_from_incomplete_furnace_with_pickaxe')

    event.recipes.create
        .item_application()
        .blockInput('kubejs:incomplete_furnace')
        .heldItem('#minecraft:shovels')
        .keepBlock()
        .damageHeldItem(2)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 7,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .actions([{ type: 'set_block', block: 'minecraft:furnace[lit=false]', copy_properties: false }])
        .id('cwi:item_application/furnace_from_incomplete_furnace_with_shovel')

    event.recipes.create
        .item_application()
        .blockInput('kubejs:incomplete_furnace')
        .heldItem('minecraft:flint')
        .keepBlock()
        .consumeHeldItem(1)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 3,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 2, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .actions([{ type: 'damage_player', amount: 1.0 }])
        .actions([
            {
                type: 'if',
                chance: 0.87,
                then: [
                    { type: 'set_block', block: 'minecraft:furnace[lit=false]', copy_properties: false },
                    {
                        type: 'particle',
                        id: 'minecraft:falling_dust',
                        block: 'minecraft:gravel',
                        count: 4,
                        dx: 0.4,
                        dy: 0.3,
                        dz: 0.4,
                        speed: 0.03
                    },
                    { type: 'particle', id: 'minecraft:smoke', count: 3, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 }
                ]
            }
        ])
        .id('cwi:item_application/furnace_from_incomplete_furnace_with_flint')

// Crafting Table

    event.recipes.create
        .item_application()
        .blockInput('kubejs:ash_brick_base')
        .heldItem('#cwi:leathers')
        .keepBlock()
        .consumeHeldItem(1)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 3,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .actions([{ type: 'set_block', block: 'kubejs:incomplete_crafting_table', copy_properties: false }])
        .id('cwi:item_application/incomplete_crafting_table_from_ash_brick_base')

    event.recipes.create
        .item_application()
        .blockInput('kubejs:incomplete_crafting_table')
        .heldItem('minecraft:flint')
        .keepBlock()
        .consumeHeldItem(1)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'kubejs:incomplete_crafting_table',
            count: 3,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .actions([{ type: 'set_block', block: 'minecraft:crafting_table', copy_properties: false }])
        .id('cwi:item_application/crafting_table_from_incomplete_crafting_table_with_flint')

    event.recipes.create
        .item_application()
        .blockInput('kubejs:incomplete_crafting_table')
        .heldItem('#minecraft:axes')
        .keepBlock()
        .damageHeldItem(1)
        .cooldown('0.3s')
        .particle({
            id: 'minecraft:falling_dust',
            block: 'kubejs:incomplete_crafting_table',
            count: 3,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .actions([{ type: 'set_block', block: 'minecraft:crafting_table', copy_properties: false }])
        .id('cwi:item_application/crafting_table_from_incomplete_crafting_table_with_axe')

// Dead Leaves

    event.recipes.create
        .item_application()
        .blockInput('kubejs:dead_leaves')
        .heldItem('#c:tools/knife')
        .removeBlock()
        .damageHeldItem(1)
        .cooldown('0.3s')
        .drops([
            '2x minecraft:stick',
            Item('minecraft:stick').withChance(0.75),
            Item('minecraft:stick').withChance(0.43),
            Item('farmersdelight:straw').withChance(0.37),
            Item('kubejs:ash').withChance(0.27),
            Item('kubejs:charcoal_powder').withChance(0.13),
            Item('minersdelight:arthropod').withChance(0.07),
            Item('minersdelight:silverfish_eggs').withChance(0.05)
        ])
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 7,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .id('cwi:item_application/dead_leaves_with_knife')

// Scrap Block

    event.recipes.create
        .item_application()
        .blockInput('kubejs:scrap_block')
        .emptyHand()
        .results('kubejs:small_scrap_block')
        .sneaking()
        .cooldown('0.75s')
        .drops([
            Item('tfmg:screw').withChance(0.75),
            Item('kubejs:rubber').withChance(0.75),
            Item('kubejs:rubber').withChance(0.75),
            Item('tfmg:synthetic_string').withChance(0.75),
            Item('tfmg:synthetic_string').withChance(0.75),
            Item('tfmg:synthetic_leather').withChance(0.75),
            Item('kubejs:ash').withChance(0.5),
            Item('kubejs:ash').withChance(0.5),
            Item('kubejs:ash').withChance(0.5)
        ])
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 16,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({ id: 'minecraft:smoke', count: 12, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .actions([{ type: 'if', chance: 0.5, then: [{ type: 'damage_player', amount: 1.0 }] }])
        .id('cwi:item_application/scrap_block_with_empty_hand')

// Dead Bush

    event.recipes.create
        .item_application()
        .blockInput('minecraft:dead_bush')
        .heldItem('#c:tools/knife')
        .removeBlock()
        .damageHeldItem(1)
        .cooldown('0.3s')
        .particle({ id: 'minecraft:smoke', count: 3, dx: 0.1, dy: 0.1, dz: 0.1, speed: 0.03 })
        .actions([
            {
                type: 'if',
                sneaking: true,
                then: [{ type: 'drop', stack: { id: 'minecraft:dead_bush', count: 1 } }],
                else: [
                    { type: 'drop', stack: { id: 'minecraft:stick', count: 1 } },
                    { type: 'drop', stack: { id: 'minecraft:stick', count: 1 }, chance: 0.75 },
                    { type: 'drop', stack: { id: 'minecraft:stick', count: 1 }, chance: 0.37 },
                    { type: 'drop', stack: { id: 'farmersdelight:straw', count: 1 }, chance: 0.17 },
                    { type: 'drop', stack: { id: 'kubejs:ash', count: 1 }, chance: 0.13 }
                ]
            }
        ])
        .id('cwi:item_application/dead_bush_with_knife')

// Crystalized Phyllite

    event.recipes.create
        .item_application()
        .blockInput('kubejs:crystalized_phyllite')
        .heldItem('minecraft:brush')
        .sneaking()
        .keepBlock()
        .damageHeldItem(1)
        .cooldown('0.75s')
        .drops([Item('minecraft:redstone').withChance(0.13), Item('kubejs:quartz_powder').withChance(0.27)])
        .actions([
            {
                type: 'if',
                chance: 0.23,
                then: [
                    { type: 'set_block', block: 'kubejs:mossy_phyllite', copy_properties: false },
                    { type: 'drop', stack: { id: 'kubejs:crystallum_coccus', count: 1 } }
                ]
            }
        ])
        .particle({ id: 'minecraft:electric_spark', count: 2, dx: 0.1, dy: 0.1, dz: 0.1, speed: 0.02 })
        .particle({ id: 'minecraft:glow', count: 4, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .id('cwi:item_application/crystalized_phyllite_with_brush')

// Burnt Logs

    event.recipes.create
        .item_application('kubejs:stripped_burnt_log', ['kubejs:burnt_log', '#minecraft:axes'])
        .damageHeldItem(1)
        .cooldown('0.2s')
        .drops([
            '2x kubejs:dark_ash',
            Item('kubejs:dark_ash').withChance(0.57),
            Item('kubejs:dark_ash').withChance(0.23)
        ])
        .sound('minecraft:item.axe.strip', 1.0, 1.0)
        .sound('minecraft:block.sand.place', 0.8, 0.5)
        .particle({ id: 'minecraft:large_smoke', count: 3, dx: 0.1, dy: 0.1, dz: 0.1, speed: 0.02 })
        .particle({ id: 'minecraft:smoke', count: 7, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .particle({
            id: 'minecraft:block',
            block: 'kubejs:burnt_log',
            count: 30,
            dx: 0.35,
            dy: 0.35,
            dz: 0.35,
            speed: 0.05
        })
        .id('cwi:item_application/strip_burnt_log')

    event.recipes.create
        .item_application('kubejs:stripped_broken_burnt_log', ['kubejs:broken_burnt_log', '#minecraft:axes'])
        .damageHeldItem(1)
        .cooldown('0.2s')
        .drops(['kubejs:dark_ash', Item('kubejs:dark_ash').withChance(0.73)])
        .sound('minecraft:item.axe.strip', 1.0, 1.0)
        .sound('minecraft:block.sand.place', 0.8, 0.5)
        .particle({ id: 'minecraft:large_smoke', count: 2, dx: 0.1, dy: 0.1, dz: 0.1, speed: 0.02 })
        .particle({ id: 'minecraft:smoke', count: 4, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .particle({
            id: 'minecraft:block',
            block: 'kubejs:broken_burnt_log',
            count: 30,
            dx: 0.35,
            dy: 0.35,
            dz: 0.35,
            speed: 0.05
        })
        .id('cwi:item_application/strip_broken_burnt_log')

    event.recipes.create
        .item_application('kubejs:stripped_broken_burnt_log', ['kubejs:stripped_burnt_log', '#minecraft:axes'])
        .damageHeldItem(1)
        .cooldown('0.2s')
        .drops([
            '5x createdieselgenerators:wood_chip',
            Item('3x createdieselgenerators:wood_chip').withChance(0.75),
            Item('2x kubejs:dark_ash').withChance(0.73)
        ])
        .sound('minecraft:block.wood.break', 1.0, 1.0)
        .particle({ id: 'minecraft:large_smoke', count: 1, dx: 0.1, dy: 0.1, dz: 0.1, speed: 0.02 })
        .particle({ id: 'minecraft:smoke', count: 3, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .particle({
            id: 'minecraft:block',
            block: 'kubejs:stripped_burnt_log',
            count: 30,
            dx: 0.35,
            dy: 0.35,
            dz: 0.35,
            speed: 0.05
        })
        .id('cwi:item_application/break_stripped_burnt_log')

    event.recipes.create
        .item_application()
        .blockInput('kubejs:stripped_broken_burnt_log')
        .heldItem('#minecraft:axes')
        .removeBlock()
        .damageHeldItem(1)
        .cooldown('0.2s')
        .drops([
            '3x createdieselgenerators:wood_chip',
            Item('createdieselgenerators:wood_chip').withChance(0.75),
            Item('2x kubejs:dark_ash').withChance(0.73)
        ])
        .sound('minecraft:block.wood.break', 1.0, 1.0)
        .particle({ id: 'minecraft:large_smoke', count: 1, dx: 0.1, dy: 0.1, dz: 0.1, speed: 0.02 })
        .particle({ id: 'minecraft:smoke', count: 3, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .id('cwi:item_application/break_stripped_broken_burnt_log')

// Ash Logs

    event.recipes.create
        .item_application('kubejs:stripped_ash_log', ['kubejs:ash_log', '#minecraft:axes'])
        .damageHeldItem(1)
        .cooldown('0.2s')
        .drops(['kubejs:ash', Item('kubejs:ash').withChance(0.73), Item('kubejs:ash').withChance(0.27)])
        .sound('minecraft:item.axe.strip', 1.0, 1.0)
        .sound('minecraft:block.sand.place', 0.3, 0.3)
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 7,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({
            id: 'minecraft:block',
            block: 'kubejs:ash_log',
            count: 30,
            dx: 0.35,
            dy: 0.35,
            dz: 0.35,
            speed: 0.05
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .id('cwi:item_application/strip_ash_log')

    event.recipes.create
        .item_application('kubejs:stripped_broken_ash_log', ['kubejs:broken_ash_log', '#minecraft:axes'])
        .damageHeldItem(1)
        .cooldown('0.2s')
        .drops([Item('kubejs:ash').withChance(0.63), Item('kubejs:ash').withChance(0.13)])
        .sound('minecraft:item.axe.strip', 1.0, 1.0)
        .sound('minecraft:block.sand.place', 0.3, 0.3)
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 4,
            dx: 0.4,
            dy: 0.3,
            dz: 0.4,
            speed: 0.03
        })
        .particle({
            id: 'minecraft:block',
            block: 'kubejs:broken_ash_log',
            count: 30,
            dx: 0.35,
            dy: 0.35,
            dz: 0.35,
            speed: 0.05
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .id('cwi:item_application/strip_broken_ash_log')

    event.recipes.create
        .item_application('kubejs:stripped_broken_ash_log', ['kubejs:stripped_ash_log', '#minecraft:axes'])
        .damageHeldItem(1)
        .cooldown('0.2s')
        .drops([
            '6x createdieselgenerators:wood_chip',
            Item('4x createdieselgenerators:wood_chip').withChance(0.85),
            Item('kubejs:ash').withChance(0.53)
        ])
        .sound('minecraft:block.wood.break', 1.0, 1.0)
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 3,
            dx: 0.3,
            dy: 0.3,
            dz: 0.3,
            speed: 0.01
        })
        .particle({
            id: 'minecraft:block',
            block: 'kubejs:stripped_ash_log',
            count: 30,
            dx: 0.35,
            dy: 0.35,
            dz: 0.35,
            speed: 0.05
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .id('cwi:item_application/break_stripped_ash_log')

    event.recipes.create
        .item_application()
        .blockInput('kubejs:stripped_broken_ash_log')
        .heldItem('#minecraft:axes')
        .removeBlock()
        .damageHeldItem(1)
        .cooldown('0.2s')
        .drops([
            '3x createdieselgenerators:wood_chip',
            Item('2x createdieselgenerators:wood_chip').withChance(0.85),
            Item('kubejs:ash').withChance(0.53)
        ])
        .sound('minecraft:block.wood.break', 1.0, 1.0)
        .particle({
            id: 'minecraft:falling_dust',
            block: 'minecraft:gravel',
            count: 3,
            dx: 0.3,
            dy: 0.3,
            dz: 0.3,
            speed: 0.01
        })
        .particle({ id: 'minecraft:smoke', count: 5, dx: 0.3, dy: 0.3, dz: 0.3, speed: 0.05 })
        .id('cwi:item_application/break_stripped_broken_ash_log')
})

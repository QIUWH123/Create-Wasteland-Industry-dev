// priority: 7300

const $DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
const $ItemRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $PickaxeItem = Java.loadClass('net.minecraft.world.item.PickaxeItem')
const $AxeItem = Java.loadClass('net.minecraft.world.item.AxeItem')
const $ShovelItem = Java.loadClass('net.minecraft.world.item.ShovelItem')
const $Tool = Java.loadClass('net.minecraft.world.item.component.Tool')
const $ToolRule = Java.loadClass('net.minecraft.world.item.component.Tool$Rule')
const $Optional = Java.loadClass('java.util.Optional')
const $Float = Java.loadClass('java.lang.Float')
const $ArrayList = Java.loadClass('java.util.ArrayList')

ItemEvents.modification(event => {
// Fire Resistance

    let fireResistance = function (id) {
        event.modify(id, item => {
            item.setFireResistant()
        })
    }

// Food Properties Helper

    let foodFastToEat = function (food) {
        event.modify(food, item => {
            item.modifyFood(food => {
                food.fastToEat()
            })
        })
    }

    let foodHungers = function (food, hunger, saturation) {
        hunger = hunger || 3
        saturation = saturation || 0.5
        event.modify(food, item => {
            item.modifyFood(food => {
                food.nutrition(hunger)
                food.saturation(saturation / hunger)
            })
        })
    }

    let foodEffects = function (food, effect, duration, strength, probability) {
        duration = duration || 10
        strength = strength || 0
        probability = probability || 1
        event.modify(food, item => {
            item.modifyFood(food => {
                food.effect(effect, 20 * duration, strength, probability)
            })
        })
    }

    let removeEffects = function (food, effect) {
        event.modify(food, item => {
            item.modifyFood(food => {
                food.removeEffect(effect)
            })
        })
    }

// Item Property Changes

    let burnTimeChange = (item, burnTime) => {
        event.modify(item, item => {
            item.setBurnTime(burnTime)
        })
    }

    let maxStackSizeChange = function (item, maxStackSize) {
        event.modify(item, item => {
            item.setMaxStackSize(maxStackSize)
        })
    }

    let maxDamageChange = function (item, maxDamage) {
        event.modify(item, item => {
            item.setMaxDamage(maxDamage)
        })
    }

    let maxDamageMultiply = (item, factor) => {
        event.modify(item, item => {
            const maxDamage = item.item().components().get($DataComponents.MAX_DAMAGE)
            if (maxDamage !== null && maxDamage !== undefined) {
                item.setMaxDamage(maxDamage * factor)
            }
        })
    }

    let attackSpeedChange = (item, attackSpeed) => {
        event.modify(item, item => {
            item.setAttackSpeed(attackSpeed - 4)
        })
    }

// Food Values

    foodHungers('minecraft:wheat_seeds', 2, 1.0)
    foodFastToEat('minecraft:wheat_seeds')

    foodHungers('minecraft:melon_seeds', 1, 0.5)
    foodFastToEat('minecraft:melon_seeds')

    foodHungers('minecraft:pumpkin_seeds', 3, 1.5)
    foodFastToEat('minecraft:pumpkin_seeds')

    foodHungers('minecraft:beetroot_seeds', 3, 1.5)
    foodFastToEat('minecraft:beetroot_seeds')

    foodHungers('farmersdelight:cabbage_seeds', 2, 1.0)
    foodFastToEat('farmersdelight:cabbage_seeds')

    foodHungers('farmersdelight:tomato_seeds', 2, 1.0)
    foodFastToEat('farmersdelight:tomato_seeds')

    foodHungers('ratatouille:compost_mass', 4, 2.0)
    foodEffects('ratatouille:compost_mass', 'minecraft:nausea', 5, 1, 0.3)

    foodHungers('minecraft:sugar_cane', 4, 1.2)
    foodHungers('minecraft:bamboo', 2, 0.6)

    foodHungers('ratatouille:compost_residue', 6, 3.0)
    foodEffects('ratatouille:compost_residue', 'minecraft:nausea', 5, 1, 0.8)
    foodEffects('ratatouille:compost_residue', 'minecraft:hunger', 5, 1, 0.3)

// Space Suits

    const spaceSuits = Platform.isLoaded('ad_astra')
        ? [
                'ad_astra:space_helmet',
                'ad_astra:space_suit',
                'ad_astra:space_pants',
                'ad_astra:space_boots',
                'ad_astra:netherite_space_helmet',
                'ad_astra:netherite_space_suit',
                'ad_astra:netherite_space_pants',
                'ad_astra:netherite_space_boots'
            ]
        : []

// Multiply Space Suit Durability

    spaceSuits.forEach(id => maxDamageMultiply(id, 4))

// Potion Stack Size

    maxStackSizeChange('minecraft:potion', 16)

// Burn Time Values

    burnTimeChange('kubejs:ash_log', 200)
    burnTimeChange('kubejs:broken_ash_log', 100)
    burnTimeChange('kubejs:stripped_ash_log', 200)
    burnTimeChange('kubejs:stripped_broken_ash_log', 100)

    burnTimeChange('kubejs:burnt_log', 100)
    burnTimeChange('kubejs:broken_burnt_log', 50)
    burnTimeChange('kubejs:stripped_burnt_log', 100)
    burnTimeChange('kubejs:stripped_broken_burnt_log', 50)

    burnTimeChange('ratatouille:compost_residue', 100)

    burnTimeChange('kubejs:peat', 200)
    burnTimeChange('kubejs:lignite_item', 400)
    burnTimeChange('kubejs:lignite_powder', 400)
    burnTimeChange('kubejs:bituminous_coal', 800)

    burnTimeChange('kubejs:coal_powder', 1600)
    burnTimeChange('kubejs:charcoal_powder', 1600)
    burnTimeChange('kubejs:charcoal_block', 16000)

// Mining Speed Changes

    const items = $ItemRegistries.ITEM
    items.forEach(toolItem => {
        if (!(toolItem instanceof $PickaxeItem || toolItem instanceof $AxeItem || toolItem instanceof $ShovelItem)) return

        event.modify(items.getKey(toolItem).toString(), item => {
            const tool = toolItem.components().get($DataComponents.TOOL)
            const rules = new $ArrayList()
            tool.rules().forEach(rule => {
                if (rule.speed().isPresent()) {
                    const speed = $Optional.of(new $Float(rule.speed().get() * 1.10))
                    rules.add(new $ToolRule(rule.blocks(), speed, rule.correctForDrops()))
                } else {
                    rules.add(rule)
                }
            })
            item.setTool(new $Tool(rules, tool.defaultMiningSpeed(), tool.damagePerBlock()))
        })
    })

// Max Damage Changes

    maxDamageChange('minecraft:iron_sword', 683)
    maxDamageChange('minecraft:iron_axe', 683)
    maxDamageChange('minecraft:iron_pickaxe', 683)
    maxDamageChange('minecraft:iron_shovel', 683)
    maxDamageChange('minecraft:iron_hoe', 683)
    maxDamageChange('minecraft:iron_hammer', 683)
    maxDamageChange('farmersdelight:iron_knife', 687)

    maxDamageChange('minecraft:golden_sword', 173)
    maxDamageChange('minecraft:golden_axe', 173)
    maxDamageChange('minecraft:golden_pickaxe', 173)
    maxDamageChange('minecraft:golden_shovel', 173)
    maxDamageChange('minecraft:golden_hoe', 173)
    maxDamageChange('minecraft:golden_hammer', 173)
    maxDamageChange('farmersdelight:golden_knife', 173)

    maxDamageChange('minecraft:netherite_sword', 3627)
    maxDamageChange('minecraft:netherite_axe', 3627)
    maxDamageChange('minecraft:netherite_pickaxe', 3627)
    maxDamageChange('minecraft:netherite_shovel', 3627)
    maxDamageChange('minecraft:netherite_hoe', 3627)
    maxDamageChange('minecraft:netherite_hammer', 3627)
    maxDamageChange('farmersdelight:netherite_knife', 3627)

    maxDamageChange('create:sand_paper', 24)
    maxDamageChange('create:red_sand_paper', 24)

// Attack Speed Changes

    global.hammers.forEach(([id]) => {
        attackSpeedChange(id, 1)
    })

    attackSpeedChange('kubejs:lead_sword', 0.8)
    attackSpeedChange('kubejs:lead_axe', 0.45)
    attackSpeedChange('kubejs:lead_pickaxe', 0.6)
    attackSpeedChange('kubejs:lead_shovel', 0.5)
    attackSpeedChange('kubejs:lead_hoe', 1.5)
    attackSpeedChange('minecraft:lead_hammer', 0.3)
})

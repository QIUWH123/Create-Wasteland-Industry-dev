// priority: 9500

const $ArmorType = Java.loadClass('net.minecraft.world.item.ArmorItem$Type')
const $ArmorAttributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
const $ArmorAttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const $ArmorAttributeOperation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
const $ArmorSlotGroup = Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup')
const $ArmorResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const $ArmorComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
const $ArmorComponentMap = Java.loadClass('net.minecraft.core.component.DataComponentMap')
const $HashMap = Java.loadClass('java.util.HashMap')
const $ArmorInteger = Java.loadClass('java.lang.Integer')

const customArmorMaterials = ['bronze', 'steel', 'stainless_steel']
const armorParts = Object.keys(global.armorSlots)

StartupEvents.registry('armor_material', event => {
    customArmorMaterials.forEach(material => {
        const profile = global.materialStats.armor(material)
        const defense = new $HashMap()
        armorParts.forEach(part => {
            const stats = global.materialStats.armorPiece(profile, part)
            defense.put($ArmorType.valueOf(part.toUpperCase()), $ArmorInteger.valueOf(stats.defense))
        })

        const repair = ingot(material)
        const repairIngredient = repair.startsWith('kubejs:') ? `#cwi:${material}_ingots` : repair
        event
            .create(material)
            .defense(defense)
            .enchantmentValue(0)
            .repairIngredient(() => Ingredient.of(repairIngredient))
            .toughness(profile.toughness)
            .knockbackResistance(profile.knockbackResistance)
    })
})

// Armors
StartupEvents.registry('item', event => {
    customArmorMaterials.forEach(material => {
        const profile = global.materialStats.armor(material)
        armorParts.forEach(part => {
            const stats = global.materialStats.armorPiece(profile, part)
            event
                .create(`${material}_${part}`, part)
                .material(`kubejs:${material}`)
                .maxDamage(stats.durability)
                .texture(`kubejs:item/armors/${material}_${part}`)
                .unstackable()
        })
    })
})

// Vanilla Armor

ItemEvents.modification(event => {
    const vanillaArmor = {
        leather: { durability: 10, protection: 7 },
        chainmail: { durability: 22.5, protection: 12 },
        golden: global.materialStats.armor('gold'),
        iron: global.materialStats.armor('iron'),
        diamond: { durability: 33, protection: 20 },
        netherite: global.materialStats.armor('netherite')
    }

    Object.entries(vanillaArmor).forEach(([material, profile]) => {
        armorParts.forEach(part => {
            const stats = global.materialStats.armorPiece(profile, part)
            event.modify(`minecraft:${material}_${part}`, item => {
                item.setMaxDamage(stats.durability)

                const armor = item.item()
                let modifiers = item.getAttributeModifiers()
                if (modifiers.modifiers().isEmpty()) modifiers = armor.getDefaultAttributeModifiers()

                const id = $ArmorResourceLocation.parse(`minecraft:armor.${part}`)
                const modifier = new $ArmorAttributeModifier(id, stats.defense, $ArmorAttributeOperation.ADD_VALUE)
                const slot = $ArmorSlotGroup.bySlot(armor.getEquipmentSlot())
                modifiers = modifiers.withModifierAdded($ArmorAttributes.ARMOR, modifier, slot)
                if (profile.toughness !== undefined) {
                    const toughness = new $ArmorAttributeModifier(id, profile.toughness, $ArmorAttributeOperation.ADD_VALUE)
                    const knockback = new $ArmorAttributeModifier(id, profile.knockbackResistance, $ArmorAttributeOperation.ADD_VALUE)
                    modifiers = modifiers
                        .withModifierAdded($ArmorAttributes.ARMOR_TOUGHNESS, toughness, slot)
                        .withModifierAdded($ArmorAttributes.KNOCKBACK_RESISTANCE, knockback, slot)
                }
                item.set($ArmorComponentMap.builder().set($ArmorComponents.ATTRIBUTE_MODIFIERS, modifiers).build())
            })
        })
    })
})

// Tools
StartupEvents.registry('item', event => {
    const stats = {
        stainless_steel: { sword: 9, axe: 12, pickaxe: 6.5, shovel: 7, hoe: 1 },
        steel: { sword: 8, axe: 11, pickaxe: 6, shovel: 6.5, hoe: 1 },
        bronze: { sword: 7, axe: 10, pickaxe: 5, shovel: 5.5, hoe: 1 },
        industrial_iron: { sword: 7, axe: 10, pickaxe: 5, shovel: 5.5, hoe: 1 },
        brass: { sword: 6, axe: 9, pickaxe: 4, shovel: 4.5, hoe: 1 },
        zinc: { sword: 5, axe: 8, pickaxe: 3.5, shovel: 4, hoe: 1 },
        copper: { sword: 5, axe: 8, pickaxe: 3.5, shovel: 4, hoe: 1 },
        lead: { sword: 8, axe: 11, pickaxe: 6, shovel: 6.5, hoe: 1 },
        rusted_iron: { sword: 4, axe: 7, pickaxe: 3, shovel: 3.5, hoe: 1 }
    }
    Object.entries(stats).forEach(([material, tools]) => {
        Object.entries(tools).forEach(([tool, dmg]) => {
            event
                .create(`${material}_${tool}`, tool)
                .texture(`kubejs:item/tools/${material}_${tool}`)
                .tier(material)
                .attackDamageBaseline(dmg)
                .unstackable()
                .tag(`minecraft:${tool}s`)
        })
    })

    const toolSets = [
        { material: 'iron', tier: 'cwi_iron', axeDamage: 6, axeSpeed: -3.1, hoeDamage: -2, hoeSpeed: -1, fireResistant: false },
        { material: 'golden', tier: 'cwi_golden', axeDamage: 6, axeSpeed: -3, hoeDamage: 0, hoeSpeed: -3, fireResistant: false },
        { material: 'netherite', tier: 'cwi_netherite', axeDamage: 5, axeSpeed: -3, hoeDamage: -4, hoeSpeed: 0, fireResistant: true },
        { material: 'nickel', tier: 'nickel', axeDamage: 6, axeSpeed: -3.1, hoeDamage: -2, hoeSpeed: -1, fireResistant: false }
    ]

    toolSets.forEach(set => {
        const tools = [
            ['sword', 3, -2.4],
            ['axe', set.axeDamage, set.axeSpeed],
            ['pickaxe', 1, -2.8],
            ['shovel', 1.5, -3],
            ['hoe', set.hoeDamage, set.hoeSpeed]
        ]

        tools.forEach(([tool, damage, speed]) => {
            const name = `${set.material}_${tool}`
            const item = event
                .create(name, tool)
                .texture(`kubejs:item/tools/${name}`)
                .tier(set.tier)
                .attackDamageBaseline(damage)
                .speedBaseline(speed)
                .fireResistant(set.fireResistant)

            if (set.material === 'golden') item.tag('minecraft:piglin_loved')
        })
    })
})

// ToolTiers
ItemEvents.toolTierRegistry(event => {
    event.addBasedOnExisting('cwi_iron', 'iron', tier => tier.setUses(683))
    event.addBasedOnExisting('cwi_golden', 'gold', tier => tier.setUses(173))
    event.addBasedOnExisting('cwi_netherite', 'netherite', tier => tier.setUses(3627))
    event.addBasedOnExisting('nickel', 'iron', tier => {
        tier.setUses(700)
        tier.setRepairIngredient(Ingredient.of(ingot('nickel')))
    })

    const materialStats = global.materialStats
    const tiers = {
        steel: [materialStats.tool('steel'), 3, 0, ingot('steel')],
        stainless_steel: [materialStats.tool('stainless_steel'), 4, 0, ingot('stainless_steel')],
        bronze: [materialStats.tool('bronze'), 2, 0, ingot('bronze')],
        industrial_iron: [{ uses: 927, speed: 9 }, 2, 0, ingot('industrial_iron')],
        brass: [materialStats.tool('brass'), 2, 0, ingot('brass')],
        zinc: [{ uses: 187, speed: 5 }, 1, 0, ingot('zinc')],
        copper: [materialStats.tool('copper'), 2, 0, ingot('copper')],
        lead: [{ uses: 154, speed: 1 }, 2, 0, ingot('lead')],
        rusted_iron: [{ uses: 287, speed: 4 }, 2, 0, ingot('rusted_iron')]
    }
    Object.entries(tiers).forEach(([name, [stats, level, bonus, repair]]) => {
        event.add(name, tier => {
            const miningTiers = ['wooden', 'stone', 'iron', 'diamond', 'netherite']
            tier.setUses(stats.uses)
            tier.setSpeed(stats.speed)
            tier.setAttackDamageBonus(bonus)
            tier.setIncorrectBlocksForDropsTag(`minecraft:incorrect_for_${miningTiers[level]}_tool`)
            tier.setEnchantmentValue(0)
            const repairIngredient = repair.startsWith('kubejs:') ? `#cwi:${name}_ingots` : repair
            tier.setRepairIngredient(Ingredient.of(repairIngredient))
        })
    })
})

// Misc
const $ShieldItem = Java.loadClass('net.minecraft.world.item.ShieldItem')
const $ItemProperties = Java.loadClass('net.minecraft.world.item.Item$Properties')

StartupEvents.registry('item', event => {
    event.createCustom('steel_shield', () => {
        return new $ShieldItem(new $ItemProperties().durability(global.materialStats.tool('steel').uses))
    })
    event.createCustom('stainless_steel_shield', () => {
        return new $ShieldItem(new $ItemProperties().durability(global.materialStats.tool('stainless_steel').uses))
    })

    event.create('small_hammer').unstackable().maxDamage(143)

    event.create('whetstone').unstackable().maxDamage(37).texture('kubejs:item/whetstone/whetstone')

    event.create('fine_whetstone').unstackable().maxDamage(73).texture('kubejs:item/whetstone/fine_whetstone')

    event
        .create('incomplete_whetstone', 'create:sequenced_assembly')
        .unstackable()
        .texture('kubejs:item/whetstone/incomplete_whetstone')

    event
        .create('incomplete_fine_whetstone', 'create:sequenced_assembly')
        .unstackable()
        .texture('kubejs:item/whetstone/incomplete_fine_whetstone')

    event
        .create('carbon-sealed_quartzite_base')
        .unstackable()
        .texture('kubejs:item/whetstone/carbon-sealed_quartzite_base')

    event
        .create('incomplete_quartzite_base', 'create:sequenced_assembly')
        .unstackable()
        .texture('kubejs:item/whetstone/incomplete_quartzite_base')

    event.create('lapped_quartzite_base').unstackable().texture('kubejs:item/whetstone/lapped_quartzite_base')
})

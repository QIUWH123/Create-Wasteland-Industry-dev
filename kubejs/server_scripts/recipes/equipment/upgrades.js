// priority: 5200

ServerEvents.recipes(event => {
// Material And Tool Armor Definitions

    const MAT = {
        leather: {
            tier: 1,
            multiplier: 1.65,
            tools: false,
            armor: true,
            prefix: 'minecraft:leather_',
            sheet: 'minecraft:leather',
            rod: 'minecraft:stick',
            ingot: 'minecraft:leather',
            block: 'minecraft:leather'
        },
        stone: {
            tier: 1,
            multiplier: 1.4,
            tools: true,
            armor: false,
            prefix: 'minecraft:stone_',
            sheet: 'minecraft:cobblestone',
            rod: 'minecraft:stick',
            ingot: 'minecraft:cobblestone',
            block: 'minecraft:cobblestone'
        },
        rusted_iron: { tier: 1, multiplier: 1.25, tools: true, armor: false, prefix: 'kubejs:rusted_iron_' },
        golden: { tier: 2, multiplier: 0.8, tools: true, armor: true, prefix: 'minecraft:golden_' },
        zinc: { tier: 2, multiplier: 1.1, tools: true, armor: false, prefix: 'kubejs:zinc_' },
        copper: { tier: 2, multiplier: 1.15, tools: true, armor: false, prefix: 'kubejs:copper_' },
        lead: { tier: 2, multiplier: 1.1, tools: true, armor: false, prefix: 'kubejs:lead_' },
        iron: { tier: 2, multiplier: 1.0, tools: true, armor: true, prefix: 'minecraft:iron_' },
        brass: { tier: 3, multiplier: 0.9, tools: true, armor: false, prefix: 'kubejs:brass_' },
        industrial_iron: { tier: 3, multiplier: 0.8, tools: true, armor: false, prefix: 'kubejs:industrial_iron_' },
        bronze: { tier: 3, multiplier: 0.65, tools: true, armor: true, prefix: 'kubejs:bronze_' },
        steel: { tier: 4, multiplier: 0.45, tools: true, armor: true, prefix: 'kubejs:steel_' },
        stainless_steel: { tier: 4, multiplier: 0.35, tools: true, armor: true, prefix: 'kubejs:stainless_steel_' },
        netherite: { tier: 4, multiplier: 0.25, tools: true, armor: true, prefix: 'minecraft:netherite_' }
    }

    const TOOLS = ['sword', 'pickaxe', 'axe', 'shovel', 'hoe', 'hammer']
    const ARMOR = ['helmet', 'chestplate', 'leggings', 'boots']

    function getToolId(mat, tool) {
        if (tool === 'hammer' || mat === 'stone') return `minecraft:${mat}_${tool}`
        return `kubejs:${mat}_${tool}`
    }
    function getArmorId(mat, part) {
        return MAT[mat].prefix + part
    }

// Material Component Functions

    const GLOBAL_MATERIAL_ALIASES = { golden: 'gold' }

    function upgradeSheet(mat, synthetic) {
        if (synthetic) return 'tfmg:synthetic_leather'
        if (MAT[mat].sheet) return MAT[mat].sheet
        return sheet(GLOBAL_MATERIAL_ALIASES[mat] || mat)
    }
    function upgradeRod(mat) {
        if (MAT[mat].rod) return MAT[mat].rod
        return rod(GLOBAL_MATERIAL_ALIASES[mat] || mat)
    }
    function upgradeIngot(mat, synthetic) {
        if (synthetic) return 'tfmg:synthetic_leather'
        if (MAT[mat].ingot) return MAT[mat].ingot
        return ingot(GLOBAL_MATERIAL_ALIASES[mat] || mat)
    }
    function upgradeBlock(mat) {
        if (MAT[mat].block) return MAT[mat].block
        return block(GLOBAL_MATERIAL_ALIASES[mat] || mat)
    }
    function upgradeWire(mat) {
        if (MAT[mat].wire) return MAT[mat].wire
        return getMaterial(GLOBAL_MATERIAL_ALIASES[mat] || mat, 'wire')
    }

// Recipe Definition Arrays

    const SHARP_RECIPES = [
        {
            max: 1,
            inc: 0.2,
            ing: [
                { item: 'create:sand_paper', consume: false },
                { item: 'kubejs:flint_powder', consume: true }
            ]
        },
        {
            max: 2,
            inc: 0.15,
            ing: [
                { item: 'kubejs:whetstone', consume: false },
                { item: 'kubejs:flint_powder', consume: true }
            ]
        },
        {
            max: 3,
            inc: 0.1,
            ing: [
                { item: 'kubejs:fine_whetstone', consume: false },
                { item: 'create:powdered_obsidian', consume: true }
            ]
        },
        {
            max: 4,
            inc: 0.08,
            ing: [
                { item: 'kubejs:fine_whetstone', consume: false },
                { item: 'kubejs:small_hammer', consume: false },
                { item: 'create:powdered_obsidian', consume: true }
            ]
        }
    ]

    const EFF_RECIPES = [
        {
            max: 1,
            inc: 0.2,
            ing: [
                { item: 'create:sand_paper', consume: false },
                { item: 'kubejs:flint_powder', consume: true }
            ]
        },
        {
            max: 2,
            inc: 0.15,
            ing: [
                { item: 'kubejs:whetstone', consume: false },
                { item: 'kubejs:flint_powder', consume: true }
            ]
        },
        {
            max: 3,
            inc: 0.1,
            ing: [
                { item: 'kubejs:fine_whetstone', consume: false },
                { item: 'create:powdered_obsidian', consume: true }
            ]
        },
        {
            max: 4,
            inc: 0.08,
            ing: [
                { item: 'kubejs:fine_whetstone', consume: false },
                { item: 'kubejs:small_hammer', consume: false },
                { item: 'create:powdered_obsidian', consume: true }
            ]
        }
    ]

    const SWEEP_RECIPES = [
        {
            max: 1,
            inc: 0.1,
            minTier: 2,
            ing: m => [
                { item: 'kubejs:small_hammer', consume: false },
                { item: upgradeRod(m), consume: true },
                { item: upgradeSheet(m), consume: true },
                { item: 'create:sand_paper', consume: false }
            ]
        },
        {
            max: 2,
            inc: 0.08,
            minTier: 3,
            ing: m => [
                { item: 'kubejs:small_hammer', consume: false },
                { item: upgradeRod(m), consume: true },
                { item: upgradeSheet(m), consume: true },
                { item: 'kubejs:fine_whetstone', consume: false }
            ]
        }
    ]

    const KNOCKBACK_RECIPES = [
        {
            max: 1,
            inc: 0.06,
            ing: m => [
                { item: upgradeBlock(m), consume: true },
                { item: upgradeRod(m), consume: true }
            ]
        },
        {
            max: 2,
            inc: 0.04,
            minTier: 2,
            ing: m => [
                { item: upgradeBlock(m), consume: true },
                { item: upgradeRod(m), consume: true },
                { item: 'kubejs:small_hammer', consume: false },
                { item: 'create:sand_paper', consume: false }
            ]
        }
    ]

    const SPECIAL_PROTECTION_RECIPES = [
        {
            enchant: 'minecraft:fire_protection',
            max: 1,
            inc: 0.04,
            ing: [
                { item: 'createdieselgenerators:hammer', consume: false },
                { item: 'tfmg:fireclay_ball', consume: true, count: 3 },
                { item: 'kubejs:sticky_resin', consume: true }
            ]
        },
        {
            enchant: 'minecraft:projectile_protection',
            max: 1,
            inc: 0.04,
            ing: [
                { item: 'farmersdelight:safety_net', consume: true },
                { item: 'createdieselgenerators:wire_cutters', consume: false },
                { item: 'kubejs:net', consume: true, count: 2 }
            ]
        },
        {
            enchant: 'minecraft:blast_protection',
            max: 1,
            inc: 0.04,
            ing: [
                { item: 'createdieselgenerators:hammer', consume: false },
                { item: 'kubejs:small_hammer', consume: false },
                { item: 'create:sturdy_sheet', consume: true, count: 3 },
                { item: 'create:cardboard', consume: true }
            ]
        }
    ]

    const FEATHER_FALLING_RECIPES = [
        {
            max: 2,
            inc: 0.03,
            fixedMax: true,
            ing: [
                { item: 'create:belt_connector', consume: true },
                { item: 'kubejs:rubber', consume: true }
            ]
        },
        {
            max: 2,
            inc: 0.03,
            fixedMax: true,
            ing: [
                { item: 'create:belt_connector', consume: true },
                { item: 'tfmg:rubber_sheet', consume: true }
            ]
        }
    ]

    const UNBREAKING_RECIPES = [
        {
            max: 3,
            inc: 0.02,
            ing: m => [
                { item: 'kubejs:small_hammer', consume: false },
                { item: upgradeIngot(m, false), consume: true }
            ]
        }
    ]

    const SMITE_RECIPES = [
        {
            max: 1,
            inc: 0.03,
            ing: [
                { item: sheet('silver'), consume: true, count: 2 },
                { item: rod('silver'), consume: true },
                { item: 'kubejs:small_hammer', consume: false }
            ]
        }
    ]

    const FIRE_ASPECT_RECIPES = [
        {
            max: 1,
            inc: 0.03,
            ing: [
                { item: powder('lithium'), consume: true, count: 2 },
                { item: 'kubejs:sticky_resin', consume: true },
                { item: 'kubejs:small_hammer', consume: false }
            ]
        }
    ]

    const DEPTH_STRIDER_RECIPES = [
        {
            max: 2,
            inc: 0.05,
            fixedMax: true,
            ing: [
                { item: 'minecraft:leather', consume: true },
                { item: 'kubejs:sticky_resin', consume: true },
                { item: 'kubejs:fat', consume: true },
                { item: 'kubejs:small_hammer', consume: false }
            ]
        },
        {
            max: 2,
            inc: 0.05,
            fixedMax: true,
            ing: [
                { item: 'tfmg:synthetic_leather', consume: true },
                { item: 'kubejs:sticky_resin', consume: true },
                { item: 'kubejs:fat', consume: true },
                { item: 'kubejs:small_hammer', consume: false }
            ]
        }
    ]

    const RESPIRATION_RECIPES = [
        {
            max: 1,
            inc: 0.03,
            ing: [
                { item: 'minecraft:glass_bottle', consume: true, count: 3 },
                { item: 'kubejs:rubber', consume: true },
                { item: 'kubejs:sticky_resin', consume: true },
                { item: 'kubejs:small_hammer', consume: false }
            ]
        },
        {
            max: 1,
            inc: 0.02,
            ing: [
                { item: 'minecraft:glass_bottle', consume: true, count: 3 },
                { item: 'tfmg:rubber_sheet', consume: true },
                { item: 'kubejs:sticky_resin', consume: true },
                { item: 'kubejs:small_hammer', consume: false }
            ]
        }
    ]

    const AQUA_AFFINITY_RECIPES = [
        {
            max: 1,
            inc: 0.03,
            ing: [
                { item: 'kubejs:sticky_resin', consume: true },
                { item: 'kubejs:fat', consume: true, count: 2 },
                { item: 'kubejs:small_hammer', consume: false }
            ]
        }
    ]

// General Apply Functions

    function applyToolRecipes(recipes, toolTypes, enchantId) {
        for (let mat in MAT) {
            if (!MAT.hasOwnProperty(mat)) continue
            let d = MAT[mat]
            if (!d.tools) continue
            toolTypes.forEach(tool => {
                let toolId = getToolId(mat, tool)
                recipes.forEach(r => {
                    if (r.minTier && d.tier < r.minTier) return
                    let realMax = r.fixedMax ? r.max : Math.min(r.max, d.tier)
                    if (realMax < 1) return
                    let ingredients = typeof r.ing === 'function' ? r.ing(mat) : r.ing
                    event.recipes.cwi.equipment_upgrade(toolId, ingredients, enchantId, realMax, d.multiplier * r.inc)
                })
            })
        }
    }

    function applyArmorRecipes(recipes, armorTypes, enchantId) {
        for (let mat in MAT) {
            if (!MAT.hasOwnProperty(mat)) continue
            let d = MAT[mat]
            if (!d.armor) continue
            armorTypes.forEach(part => {
                let armorId = getArmorId(mat, part)
                recipes.forEach(r => {
                    if (r.minTier && d.tier < r.minTier) return
                    let realMax = r.fixedMax ? r.max : Math.min(r.max, d.tier)
                    if (realMax < 1) return
                    let ingredients = typeof r.ing === 'function' ? r.ing(mat) : r.ing
                    event.recipes.cwi.equipment_upgrade(armorId, ingredients, enchantId, realMax, d.multiplier * r.inc)
                })
            })
        }
    }

// Register All Recipes

    applyToolRecipes(SHARP_RECIPES, ['sword'], 'minecraft:sharpness')
    applyToolRecipes(SHARP_RECIPES.slice(0, 2), ['hammer'], 'minecraft:sharpness')

    applyToolRecipes(EFF_RECIPES, ['pickaxe', 'axe', 'shovel', 'hoe'], 'minecraft:efficiency')

    applyToolRecipes(SWEEP_RECIPES, ['sword'], 'minecraft:sweeping_edge')

    applyToolRecipes(KNOCKBACK_RECIPES, ['hammer'], 'minecraft:knockback')

    applyArmorRecipes(FEATHER_FALLING_RECIPES, ['boots'], 'minecraft:feather_falling')

    applyToolRecipes(UNBREAKING_RECIPES, TOOLS, 'minecraft:unbreaking')
    applyArmorRecipes(UNBREAKING_RECIPES, ARMOR, 'minecraft:unbreaking')

    applyToolRecipes(SMITE_RECIPES, ['sword', 'hammer'], 'minecraft:smite')

    applyToolRecipes(FIRE_ASPECT_RECIPES, ['sword'], 'minecraft:fire_aspect')

    applyArmorRecipes(DEPTH_STRIDER_RECIPES, ['boots'], 'minecraft:depth_strider')

    applyArmorRecipes(RESPIRATION_RECIPES, ['helmet'], 'minecraft:respiration')

    applyToolRecipes(AQUA_AFFINITY_RECIPES, ['axe', 'pickaxe', 'sword', 'shovel'], 'minecraft:aqua_affinity')

    const SPECIAL_DURABILITY_ITEMS = [
        { item: 'kubejs:steel_pipe', mat: 'steel' },
        { item: 'farmersdelight:iron_knife', mat: 'iron' },
        { item: 'farmersdelight:golden_knife', mat: 'golden' },
        { item: 'minecraft:shears', mat: 'iron' },
        { item: 'minecraft:shield', mat: 'iron' },
        { item: 'kubejs:steel_shield', mat: 'steel' },
        { item: 'kubejs:stainless_steel_shield', mat: 'stainless_steel' }
    ]

    SPECIAL_DURABILITY_ITEMS.forEach(entry => {
        let d = MAT[entry.mat]
        event.recipes.cwi.equipment_upgrade(
            entry.item,
            [
                { item: 'kubejs:small_hammer', consume: false },
                { item: upgradeIngot(entry.mat, false), consume: true }
            ],
            'minecraft:unbreaking',
            Math.min(3, d.tier),
            d.multiplier * 0.02
        )
    })

    SPECIAL_PROTECTION_RECIPES.forEach(r => applyArmorRecipes([r], ARMOR, r.enchant))

    const LEATHER_STRINGS = ['minecraft:string', 'tfmg:synthetic_string']
    for (let mat in MAT) {
        if (!MAT.hasOwnProperty(mat)) continue
        let d = MAT[mat]
        if (!d.armor) continue
        let maxProt = Math.min(d.tier, 3)
        ARMOR.forEach(part => {
            let armorId = getArmorId(mat, part)
            if (mat !== 'leather') {
                let w = upgradeWire(mat)
                if (!w) return
                let ing = [
                    { item: 'kubejs:small_hammer', consume: false },
                    { item: upgradeRod(mat), consume: true, count: 2 },
                    { item: upgradeSheet(mat, false), consume: true, count: 2 },
                    { item: w, consume: true }
                ]
                event.recipes.cwi.equipment_upgrade(armorId, ing, 'minecraft:protection', maxProt, d.multiplier * 0.1)
            } else {
                LEATHER_STRINGS.forEach(str => {
                    let ingNat = [
                        { item: 'kubejs:small_hammer', consume: false },
                        { item: upgradeRod(mat), consume: true, count: 2 },
                        { item: upgradeSheet(mat, false), consume: true, count: 2 },
                        { item: str, consume: true }
                    ]
                    event.recipes.cwi.equipment_upgrade(
                        armorId,
                        ingNat,
                        'minecraft:protection',
                        maxProt,
                        d.multiplier * 0.1
                    )
                    let ingSyn = [
                        { item: 'kubejs:small_hammer', consume: false },
                        { item: upgradeRod(mat), consume: true, count: 2 },
                        { item: upgradeSheet(mat, true), consume: true, count: 2 },
                        { item: str, consume: true }
                    ]
                    event.recipes.cwi.equipment_upgrade(
                        armorId,
                        ingSyn,
                        'minecraft:protection',
                        maxProt,
                        d.multiplier * 0.1
                    )
                })
            }
        })
    }
})

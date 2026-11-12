// priority: 4796

// Material Item Membership

ServerEvents.tags('item', event => {
// Molds
    event.add('ratatouille:mold', ['kubejs:forming_fabric'])

// StringMaterials
    event.add('cwi:string', ['tfmg:synthetic_string', 'minecraft:string'])
    if (hasBiomancy) event.add('cwi:string', 'biomancy:mob_sinew')

// RubberBlock
    event.add('cwi:rubber_blocks', ['kubejs:rubber_block', 'kubejs:industrial_rubber_block'])

// CoalPowders
    event.add('cwi:coal_powders', ['kubejs:charcoal_powder', 'kubejs:coal_powder', 'tfmg:coal_coke_dust'])

// CharcoalItems
    event.add('cwi:charcoals', ['minecraft:charcoal', 'kubejs:charcoal_powder'])

// CoalItems
    event.add('cwi:coals', ['minecraft:coal', 'kubejs:coal_powder'])

// RubberSheets
    event.add('cwi:rubbers', ['tfmg:rubber_sheet', 'kubejs:rubber'])

// FeatherMaterials
    event.add('cwi:feathers', ['kubejs:synthetic_feather', 'minecraft:feather'])

// LeatherMaterials
    event.add('cwi:leathers', ['tfmg:synthetic_leather', 'minecraft:leather'])

// BasicMaterials
    event.add('cwi:basic_materials', ['kubejs:sulfur_powder', 'kubejs:limestone_powder', 'kubejs:caustic_soda_powder'])

// DeoxidizerPowders
    event.add('cwi:deoxidizer', [powder('silicon'), powder('aluminum'), powder('magnesium')])

// StickyMaterials
    event.add('cwi:sticky_materials', ['kubejs:sticky_resin', 'minecraft:slime_ball'])

// CobbledStonesTag
    event.add('cwi:cobbled_stones', cobbledStones)

    event.removeAll('minecraft:stone_crafting_materials')
    event.add('minecraft:stone_crafting_materials', cobbledStones)

    event.removeAll('minecraft:stone_tool_materials')
    event.add('minecraft:stone_tool_materials', cobbledStones)

// HotItems
    event.add('cwi:hot_items', [
        'minecraft:lava_bucket',
        'minecraft:magma_block',
        'minecraft:blaze_rod',
        'minecraft:blaze_powder',
        '#cwi:moltens',
        'kubejs:heated_powdered_obsidian',
        'kubejs:heated_iron_ingot',
        'kubejs:heated_industrial_iron_ingot'
    ])
    event.add('cwi:moltens', 'kubejs:liquid_silicon_bucket')

// Neurotoxin

    event.add('cwi:neurotoxin', [
        ingot('lead'),
        sheet('lead'),
        nugget('lead'),
        rod('lead'),
        powder('lead'),
        spring('lead'),
        wire('lead'),
        'kubejs:lead_sword',
        'kubejs:lead_axe',
        'kubejs:lead_pickaxe',
        'kubejs:lead_shovel',
        'kubejs:lead_hoe',
        'minecraft:lead_hammer'
    ])

    event.add('cwi:neurotoxin_lv2', [
        'kubejs:lead_sword',
        'kubejs:lead_axe',
        'kubejs:lead_pickaxe',
        'kubejs:lead_shovel',
        'kubejs:lead_hoe',
        'minecraft:lead_hammer'
    ])

    event.add('cwi:waxes', ['minecraft:honeycomb', 'kubejs:lead_axe'])

// GlassTiers
    event.add('cwi:glass1', ['minecraft:glass', 'kubejs:tempered_glass'])
    event.add('cwi:glass2', ['kubejs:tempered_glass'])
    event.add('cwi:glass3', [])

// Normal Logs
    const itemLogs = event.get('minecraft:logs').getObjectIds()
    event.add('cwi:normal_logs', itemLogs)
})

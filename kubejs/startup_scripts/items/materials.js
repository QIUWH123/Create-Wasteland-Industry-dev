// priority: 7900

const TARGET_TYPES = ['ingot', 'nugget', 'sheet', 'rod', 'wire', 'spring']

const SPECIAL_TEXTURES = {
    'bronze_ingot': 'alloyed:item/bronze_ingot',
    'bronze_nugget': 'alloyed:item/bronze_nugget',
    'bronze_sheet': 'alloyed:item/bronze_sheet'
}

StartupEvents.registry('item', event => {
    Object.values(global.materialTypes).forEach(material => {
        if (!material.items) return

        TARGET_TYPES.forEach(type => {
            let fullId = material.items[type]
            if (!fullId || !fullId.startsWith('kubejs:')) return

            let itemId = fullId.substring(7)

            let texturePath
            if (SPECIAL_TEXTURES[itemId]) texturePath = SPECIAL_TEXTURES[itemId]
            else texturePath = `kubejs:item/materials/${itemId}`

            const builder = event.create(itemId).texture(texturePath)
        // Registry Callbacks Run Before Custom Items Are Resolvable By
        // Ingredient.of(itemId). Give Each Custom Ingot A Dedicated Tag
        // So Tool And Armor Repair Ingredients Can Be Resolved Safely.
            if (type === 'ingot') builder.tag(`cwi:${material.id}_ingots`)
        })
    })
})

// Dust

StartupEvents.registry('item', event => {
    event.create('heated_powdered_obsidian')
    event.create('ash')
    event.create('dark_ash')

    const liteColorPowders = []

    const middleColorPowders = [
        ['pyrite_powder', 0xffe587],
        ['sodium_bisulfate_powder', 0xfffacd],
        ['caustic_soda_powder', 0xf0f8ff],
        ['lignin_powder', 0xe8c396],
        ['soda_powder', 0xe0feff],
        ['calcium_powder', 0xe0feff],
        ['quicklime_powder', 0xf0f0e8],
        ['calcium_chloride_powder', 0xedffba],
        ['alumina_powder', 0xf0f0f0],
        ['iron_oxide_powder', 0x8b4513],
        ['chromium_oxide_powder', 0x2e8b57],
        ['silica_powder', 0xf5f5dc],
        ['potassium_powder', 0xc8c8c8],
        ['phosphate_powder', 0xffdab9],
        ['phosphoric_acid_powder', 0xffffe0],
        ['bisphenol_a', 0xe8e8e0],
        ['terephthalic_acid', 0xf0f0e8]
    ]

    const darkColorPowders = []

    const powders = [
        'lithic_powder',
        'bone_powder',
        'quartz_powder',
        'fluorite_powder',
        'diamond_powder',
        'stainless_steel_powder',
        'gold_powder',
        'iron_powder',
        'lapis_powder',
        'copper_powder',
        'brass_powder',
        'chromium_powder',
        'cobalt_powder',
        'magnesium_powder',
        'zinc_powder',
        'vanadium_powder',
        'silicon_powder',
        'platinum_powder',
        'charcoal_powder',
        'andesite_alloy_powder',
        'nickel_powder',
        'lead_powder',
        'amethyst_powder',
        'cast_iron_powder',
        'lithium_powder',
        'bronze_powder',
        'electrum_powder',
        'netherite_powder',
        'rusted_iron_powder',
        'constantan_powder',
        'silver_powder',
        'tin_powder',
        'aluminum_powder',
        'molybdenum_powder',
        'coal_powder',
        'industrial_iron_powder',
        'steel_powder',
        'titanium_powder',
        'calcite_powder',
        'flint_powder',
        'conglomerate_powder',
        'phyllite_powder',
        'darkslate_powder',
        'sand_pile',
        'clay_powder',
        'stone_powder',
        'deepslate_powder',
        'tuff_powder',
        'claystone_powder',
        'limestone_powder',
        'granite_powder',
        'diorite_powder',
        'andesite_powder',
        'basalt_powder',
        'schist_powder',
        'gneiss_powder',
        'rhyolite_powder',
        'shale_powder',
        'quartzite_powder',
        'glass_powder',
        'borax_powder',
        'polyethylene_powder',
        'polypropylene_powder',
        'polyvinyl_chloride_powder',
        'polybenzimidazole_powder',

        'bismuth_powder',
        'zeolite_powder',
        'manganese_powder'
    ]

    powders.forEach(powder => {
        event.create(powder).texture(`kubejs:item/powders/${powder}`).tag('cwi:all_powders')
    })
    liteColorPowders.forEach(([powder, color]) => {
        event.create(powder).texture(`kubejs:item/powders/powder_lite`).color(color).tag('cwi:all_powders')
    })
    middleColorPowders.forEach(([powder, color]) => {
        event.create(powder).texture(`kubejs:item/powders/powder_middle`).color(color).tag('cwi:all_powders')
    })
    darkColorPowders.forEach(([powder, color]) => {
        event.create(powder).texture(`kubejs:item/powders/powder_dark`).color(color).tag('cwi:all_powders')
    })
})

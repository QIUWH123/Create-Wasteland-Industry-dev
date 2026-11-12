// priority: 8094

ServerEvents.recipes(event => {
// Mixing

    event.recipes.create.mixing('kubejs:andesite_compound', ['minecraft:clay_ball', 'kubejs:andesite_powder'])

// Cutting

    event.recipes.create.cutting(
        ['kubejs:precision_manual', 'kubejs:processing_note', 'kubejs:the_precision_manufacturing_engineers_log'],
        'kubejs:package'
    )

// Smelting And Blasting

    event.smelting(sheet('andesite_alloy'), 'kubejs:filled_wood_sheet_mold')
    event.blasting(sheet('andesite_alloy'), 'kubejs:filled_wood_sheet_mold')

    event.smelting(ingot('andesite_alloy'), 'kubejs:andesite_compound')
    event.blasting(ingot('andesite_alloy'), 'kubejs:andesite_compound')

    event.smelting(ingot('silver'), 'kubejs:crushed_raw_silver')
    event.blasting(ingot('silver'), 'kubejs:crushed_raw_silver')

    event.smelting(ingot('tin'), 'kubejs:crushed_raw_tin')
    event.blasting(ingot('tin'), 'kubejs:crushed_raw_tin')

    event.smelting('kubejs:terracotta_disk', 'kubejs:clay_disk')
    event.blasting('kubejs:terracotta_disk', 'kubejs:clay_disk')

    event.smelting('kubejs:terracotta_ingot_mold', 'kubejs:clay_ingot_mold')
    event.blasting('kubejs:terracotta_ingot_mold', 'kubejs:clay_ingot_mold')

    event.smelting('kubejs:terracotta_nugget_mold', 'kubejs:clay_nugget_mold')
    event.blasting('kubejs:terracotta_nugget_mold', 'kubejs:clay_nugget_mold')

    event.smelting('kubejs:terracotta_rod_mold', 'kubejs:clay_rod_mold')
    event.blasting('kubejs:terracotta_rod_mold', 'kubejs:clay_rod_mold')

    event.smelting('kubejs:terracotta_sheet_mold', 'kubejs:clay_sheet_mold')
    event.blasting('kubejs:terracotta_sheet_mold', 'kubejs:clay_sheet_mold')

    event.smelting('minecraft:charcoal', 'createdieselgenerators:chip_wood_beam')
})

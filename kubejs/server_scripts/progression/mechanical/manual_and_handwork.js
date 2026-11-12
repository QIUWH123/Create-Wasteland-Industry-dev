// priority: 8100

ServerEvents.recipes(event => {
// Shapeless

    event
        .shapeless('kubejs:mechanic_manual', [
            'kubejs:mechanic_manual_scrap_top',
            'kubejs:mechanic_manual_scrap_middle',
            'kubejs:mechanic_manual_scrap_bottom'
        ])
        .id('cwi:crafting_table/fix_mechanic_manual_manual_only')

    event
        .shapeless('kubejs:filled_wood_sheet_mold', ['kubejs:andesite_compound', 'kubejs:wood_sheet_mold'])
        .id('cwi:crafting_table/filled_wood_sheet_mold_manual_only')

    event.shapeless('kubejs:net', ['6x #cwi:string']).id('cwi:crafting_table/weaving_net_manual_only')

    event
        .shapeless('create:encased_chain_drive', ['create:andesite_casing', '#cwi:rubbers'])
        .id('cwi:crafting_table/encased_chain_drive_manual_only')

    event
        .shapeless('2x kubejs:andesite_compound', ['3x minecraft:clay_ball', '3x kubejs:andesite_powder'])
        .id('cwi:crafting_table/andesite_compound_mixing_manual_only')

    event
        .shapeless('create:white_sail', ['create:sail_frame', 'kubejs:net'])
        .id('cwi:crafting_table/white_sail_manual_only')

    event.shapeless('vintageimprovements:grinder_belt', ['create:belt_connector', '2x minecraft:sand'])

    event.shapeless('4x createdieselgenerators:wood_chip', ['createdieselgenerators:chip_wood_block'])

    event.shapeless('minecraft:slime_ball', ['kubejs:sticky_resin', 'minecraft:lime_dye'])

    event.shapeless('kubejs:reinforced_ash_brick', ['2x kubejs:ash_brick', '2x minecraft:cobblestone'])

    event.shapeless('kubejs:reinforced_ash_brick', ['2x kubejs:ash_brick', '2x minecraft:cobbled_deepslate'])

    event.shapeless('kubejs:reinforced_ash_brick', ['2x kubejs:ash_brick', '2x kubejs:cobbled_diorite'])

    event.shapeless('kubejs:reinforced_ash_brick', ['2x kubejs:ash_brick', '2x kubejs:cobbled_andesite'])

    event.shapeless('kubejs:reinforced_ash_brick', ['2x kubejs:ash_brick', '2x kubejs:cobbled_claystone'])

    event.shapeless('kubejs:reinforced_ash_brick', ['2x kubejs:ash_brick', '2x kubejs:cobbled_granite'])
})

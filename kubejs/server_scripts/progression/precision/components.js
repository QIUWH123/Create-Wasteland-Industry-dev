// priority: 8000

ServerEvents.recipes(event => {
// Shapeless

    event
        .shapeless('kubejs:quality_tool_handle', ['2x farmersdelight:canvas', wire('iron'), 'minecraft:stick'])
        .id('cwi:crafting_table/quality_tool_handle_manual_only')

    event.shapeless('create:nixie_tube', ['2x create:electron_tube']).id('cwi:crafting_table/nixie_tube_manual_only')

    event
        .shapeless('kubejs:handle', ['2x #cwi:rubbers', 'kubejs:quality_tool_handle'])
        .id('cwi:crafting_table/handle_manual_only')

    event
        .shapeless('createmetallurgy:foundry_basin', ['createmetallurgy:refractory_mortar', 'create:basin'])
        .id('cwi:crafting_table/foundry_basin_manual_only')

    event
        .shapeless('kubejs:unfinished_control_chip', [
            'tfmg:screwdriver',
            'createdieselgenerators:hammer',
            'kubejs:small_hammer',
            'kubejs:sticky_resin',
            'kubejs:brass_circuit_board',
            'create:electron_tube'
        ])
        .damageIngredient('createdieselgenerators:hammer', 1)
        .damageIngredient('tfmg:screwdriver', 3)
        .damageIngredient('kubejs:small_hammer', 3)
        .id('cwi:crafting_table/unfinished_control_chip_manual_only')

// Shaped

    event.shaped('cwi:lava_extractor_pump_blade', ['ABA', 'BCB', 'ABA'], {
        A: sheet('industrial_iron'),
        B: '#cwi:rubbers',
        C: 'create:shaft'
    })

    event.shaped('tfmg:brass_mechanical_pump', ['ABC'], {
        A: 'kubejs:andesite_bearing',
        B: 'tfmg:brass_pipe',
        C: 'create:propeller'
    })

    event.shaped('create:crafter_slot_cover', ['ABA'], {
        A: nugget('brass'),
        B: sheet('brass')
    })

    event.shaped('vintageimprovements:helve_hammer_slot_cover', ['  A', ' B ', 'A  '], {
        A: nugget('brass'),
        B: sheet('brass')
    })
})

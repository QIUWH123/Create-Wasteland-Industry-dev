// priority: 6400

ServerEvents.recipes(event => {
    event.shaped('cwi:precision_construction_wand', [' DA', ' BD', 'C  '], {
        A: 'kubejs:integrated_electron_tube',
        B: 'kubejs:quality_tool_handle',
        C: 'create:polished_rose_quartz',
        D: 'create:mechanical_arm'
    })

    event.shaped('cwi:mechanical_construction_wand', [' DA', ' BD', 'C  '], {
        A: 'kubejs:andesite_bearing',
        B: 'kubejs:quality_tool_handle',
        C: ingot('andesite_alloy'),
        D: 'kubejs:andesite_machine'
    })
})

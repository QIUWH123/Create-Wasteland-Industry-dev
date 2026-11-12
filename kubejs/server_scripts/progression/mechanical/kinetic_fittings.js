// priority: 8095

ServerEvents.recipes(event => {
    event.shaped('create:belt_connector', ['AAA'], {
        A: '#cwi:rubbers'
    })

    event.shaped('3x create:radial_chassis', [' A ', 'BAB', ' A '], {
        A: 'createdieselgenerators:chip_wood_block',
        B: ingot('andesite_alloy')
    })

    event.shaped('3x create:linear_chassis', [' B ', 'AAA', ' B '], {
        A: 'createdieselgenerators:chip_wood_block',
        B: ingot('andesite_alloy')
    })

    event.shaped('create:nozzle', ['C', 'B', 'A'], {
        A: sheet('andesite_alloy'),
        B: 'kubejs:net',
        C: wire('andesite_alloy')
    })

    event.shaped('create:super_glue', ['AB', 'CA'], {
        A: '#cwi:sticky_materials',
        B: sheet('iron'),
        C: nugget('iron')
    })

    event.shaped('create:blaze_burner', ['ABA', 'CFC', 'DED'], {
        A: sheet('iron'),
        B: '#cwi:coal_powders',
        C: rod('iron'),
        D: sheet('iron'),
        E: '#cwi:cobbled_stones',
        F: sheet('andesite_alloy')
    })

    event.shaped('create:blaze_burner', ['ABA', 'CFC', 'DED'], {
        A: sheet('iron'),
        B: 'minecraft:gunpowder',
        C: rod('iron'),
        D: sheet('iron'),
        E: '#cwi:cobbled_stones',
        F: sheet('andesite_alloy')
    })

    event.shaped('create:andesite_funnel', ['B', 'C'], {
        B: ingot('andesite_alloy'),
        C: '#cwi:rubbers'
    })

    event.shaped('2x create:andesite_tunnel', ['BB', 'CC'], {
        B: ingot('andesite_alloy'),
        C: '#cwi:rubbers'
    })
})

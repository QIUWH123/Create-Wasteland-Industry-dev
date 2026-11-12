// priority: 7998

ServerEvents.recipes(event => {
    event.shaped('create:mechanical_drill', ['A', 'B', 'C'], {
        A: 'kubejs:industrial_iron_drill_head',
        B: 'kubejs:andesite_machine',
        C: 'kubejs:industrial_casing'
    })

    event.shaped('createdieselgenerators:canister', ['CAC', 'CBC', 'CAC'], {
        A: ingot('andesite_alloy'),
        B: 'create:fluid_tank',
        C: sheet('iron')
    })

    event.shaped('createdieselgenerators:oil_barrel', ['A', 'B', 'A'], {
        A: sheet('iron'),
        B: 'create:fluid_tank'
    })

    event.shaped('ratatouille:oven', ['A', 'B', 'A'], {
        A: sheet('industrial_iron'),
        B: 'create:fluid_tank'
    })

    event.shaped('vintageimprovements:spring_coiling_machine_wheel', [' A ', 'ABA', ' A '], {
        A: sheet('bronze'),
        B: 'create:gearshift'
    })

    event.shaped('create:electron_tube', ['A', 'B'], {
        A: 'create:polished_rose_quartz',
        B: sheet('brass')
    })

    if (Platform.isLoaded('naturescompass')) {
        event.shaped('naturescompass:naturescompass', ['ABA', 'CDC', 'AEA'], {
            A: sheet('brass'),
            B: 'create_connected:control_chip',
            C: 'kubejs:integrated_electron_tube',
            D: 'create:precision_mechanism',
            E: ingot('brass')
        })
    }

    event.shaped('createmetallurgy:casting_table', ['AAA', 'A A'], {
        A: sheet('andesite_alloy')
    })

    event.shaped('createmetallurgy:foundry_basin', ['ABA', 'AAA'], {
        A: ingot('andesite_alloy'),
        B: 'createmetallurgy:refractory_mortar'
    })

    event.shaped('create:content_observer', ['ABC'], {
        A: 'kubejs:integrated_electron_tube',
        B: 'kubejs:precise_machine',
        C: 'create:attribute_filter'
    })

    event.shaped('rubberworks:compressor', ['A  ', 'BDC', 'AEA'], {
        A: sheet('industrial_iron'),
        B: 'create:fluid_pipe',
        C: ingot('industrial_iron'),
        D: 'create:crushing_wheel',
        E: 'kubejs:industrial_casing'
    })

    event.shaped('createmetallurgy:faucet', ['ABA', ' A '], {
        A: sheet('industrial_iron'),
        B: ingot('industrial_iron')
    })
})

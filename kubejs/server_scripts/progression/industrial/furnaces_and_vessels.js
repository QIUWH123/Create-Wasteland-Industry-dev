// priority: 8199

ServerEvents.recipes(event => {
    event.shaped('3x tfmg:coke_oven', ['ABA', 'BCB', 'ABA'], {
        A: sheet('industrial_iron'),
        B: ingot('industrial_iron'),
        C: 'kubejs:industrial_casing'
    })

    event.shaped('tfmg:blast_stove', ['ABA', 'BCB', 'ADA'], {
        A: sheet('cast_iron'),
        B: 'tfmg:cast_iron_pipe',
        C: 'tfmg:cast_iron_fluid_tank',
        D: 'tfmg:fireproof_bricks'
    })

    event.shaped('tfmg:air_intake', ['AEA', 'BCB', 'ADA'], {
        A: sheet('industrial_iron'),
        B: 'tfmg:cast_iron_pipe',
        C: 'kubejs:andesite_machine',
        D: 'kubejs:industrial_casing',
        E: 'create:propeller'
    })

    event.shaped('cwi:blast_furnace', ['ABA', 'CDC', 'ABA'], {
        A: 'tfmg:fireproof_bricks',
        B: sheet('cast_iron'),
        C: 'tfmg:cast_iron_fluid_tank',
        D: block('cast_iron')
    })

    event.shaped('cwi:furnace_hatch', ['ABA', 'BCB', 'ABA'], {
        A: 'tfmg:fireproof_bricks',
        B: 'tfmg:cast_iron_pipe',
        C: 'tfmg:cast_iron_fluid_tank'
    })

    event.shaped('tfmg:steel_chemical_vat', ['AAA', 'BCB', 'AAA'], {
        A: sheet('steel'),
        B: 'kubejs:steel_mechanism',
        C: 'tfmg:steel_fluid_tank'
    })

    event.shaped('tfmg:cast_iron_chemical_vat', ['AAA', 'BCB', 'AAA'], {
        A: sheet('cast_iron'),
        B: '#cwi:rubbers',
        C: 'tfmg:cast_iron_fluid_tank'
    })

    event.shaped('tfmg:steel_fluid_tank', ['A', 'B', 'A'], {
        A: sheet('steel'),
        B: '#cwi:glass2'
    })

    event.shaped('tfmg:aluminum_fluid_tank', ['A', 'B', 'A'], {
        A: sheet('aluminum'),
        B: '#cwi:glass2'
    })

    event.shaped('tfmg:cast_iron_fluid_tank', ['A', 'B', 'A'], {
        A: sheet('cast_iron'),
        B: '#cwi:glass2'
    })

    event.shaped('createmetallurgy:casting_basin', ['ABA', 'AAA'], {
        A: ingot('andesite_alloy'),
        B: 'tfmg:fireproof_bricks'
    })

    event.shaped('createmetallurgy:gauge_attachment', ['ABA', 'CCC'], {
        A: 'tfmg:industrial_pipe',
        B: 'kubejs:steel_bearing',
        C: sheet('steel')
    })
})

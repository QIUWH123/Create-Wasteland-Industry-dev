// priority: 7995

ServerEvents.recipes(event => {
    event.recipes.create.mechanical_crafting('create_sa:brass_jetpack_chestplate', ['ABCBA', 'DEFED', ' BGB '], {
        A: 'kubejs:steam_apparatus',
        B: ingot('bronze'),
        C: 'create_connected:control_chip',
        D: 'create:encased_fan',
        E: 'createdieselgenerators:engine_piston',
        F: 'kubejs:precise_machine',
        G: 'kubejs:andesite_machine'
    })

    event.recipes.create.mechanical_crafting('create_sa:brass_exoskeleton_chestplate', ['DABAD', 'CAEAC', 'GAFAG'], {
        A: ingot('bronze'),
        B: 'create:flywheel',
        C: ingot('industrial_iron'),
        D: 'kubejs:steam_apparatus',
        E: 'kubejs:precise_machine',
        F: 'kubejs:andesite_machine',
        G: 'createdieselgenerators:engine_piston'
    })

    event.recipes.create.mechanical_crafting('cwi:stirling_engine', ['BAB', 'BCB', 'DED'], {
        A: sheet('industrial_iron'),
        B: 'createdieselgenerators:engine_piston',
        C: 'kubejs:steam_apparatus',
        D: ingot('industrial_iron'),
        E: block('copper')
    })

    event.recipes.create.mechanical_crafting('create_sa:creative_filling_tank', ['ABA', 'BCB', 'ABA'], {
        A: 'create:sturdy_sheet',
        B: ingot('industrial_iron'),
        C: '#cwi:glass1'
    })

    event.recipes.create.mechanical_crafting('vintageimprovements:spring_coiling_machine', ['GBC', 'ADA', 'FEF'], {
        A: ingot('industrial_iron'),
        B: 'kubejs:industrial_iron_blade',
        C: 'vintageimprovements:spring_coiling_machine_wheel',
        D: 'kubejs:precise_machine',
        E: 'kubejs:industrial_casing',
        F: sheet('brass'),
        G: 'create_connected:control_chip'
    })

    event.recipes.create.mechanical_crafting('kubejs:robot_hand', ['  A', 'BC ', 'DB '], {
        A: sheet('industrial_iron'),
        B: rod('brass'),
        C: ingot('industrial_iron'),
        D: 'create_connected:control_chip'
    })

    event.recipes.create.mechanical_crafting('kubejs:robot_pipette', [' BA', ' CB', 'D  '], {
        A: 'create_connected:control_chip',
        B: sheet('copper'),
        C: '#cwi:rubbers',
        D: 'create:fluid_pipe'
    })

    event.recipes.create.mechanical_crafting('cwi:lava_extractor_head', [' BAB ', 'BCDCB', 'ADEDA', 'BCDCB', ' BAB '], {
        A: 'tfmg:copper_frame',
        B: ingot('industrial_iron'),
        C: 'create:sturdy_sheet',
        D: 'create:fluid_tank',
        E: 'create:hose_pulley'
    })

    event.recipes.create.mechanical_crafting('cwi:lava_extractor_pump', [' BAB ', 'BACAB', 'ACDCA', 'BACAB', ' BAB '], {
        A: 'kubejs:tempered_glass',
        B: ingot('industrial_iron'),
        C: '#cwi:rubbers',
        D: 'cwi:lava_extractor_pump_blade'
    })

    event.recipes.create.mechanical_crafting(
        'cwi:lava_extractor_stress_input',
        [' BAB ', 'BCDCB', 'ADEDA', 'BCDCB', ' BAB '],
        {
            A: sheet('industrial_iron'),
            B: ingot('industrial_iron'),
            C: '#cwi:rubbers',
            D: 'create:sturdy_sheet',
            E: 'create:shaft'
        }
    )
})

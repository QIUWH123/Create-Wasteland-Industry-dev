// priority: 7996

ServerEvents.recipes(event => {
// Mechanical Crafting

    event.recipes.create.mechanical_crafting('cwi:incubator', ['CDC', 'BAF', 'GEG'], {
        A: sheet('iron'),
        B: 'minecraft:clock',
        C: sheet('brass'),
        D: 'minecraft:glass_pane',
        E: 'kubejs:precise_machine',
        F: 'create_connected:control_chip',
        G: spring('industrial_iron')
    })

    event.recipes.create.mechanical_crafting('cwi:mixing_vessel', ['CEC', 'BAB', 'CDC'], {
        A: 'create:whisk',
        B: '#cwi:rubbers',
        C: sheet('copper'),
        D: 'kubejs:precise_machine',
        E: 'create:copper_casing'
    })

    if (Platform.isLoaded('naturescompass')) {
        event.recipes.create.mechanical_crafting('create_power_loader:brass_chunk_loader', ['EAE', 'ABA', 'CDC'], {
            A: '#cwi:glass1',
            B: 'naturescompass:naturescompass',
            C: 'create:brass_casing',
            D: 'kubejs:precise_machine',
            E: sheet('brass')
        })
    }

    event.recipes.create.mechanical_crafting('createmetallurgy:foundry_mixer', ['A', 'B', 'C'], {
        A: 'kubejs:precise_machine',
        B: 'kubejs:industrial_casing',
        C: 'createmetallurgy:sturdy_whisk'
    })

    event.recipes.create.mechanical_crafting('vintageimprovements:lathe', [' GAF ', 'DECBD', '  AF '], {
        A: spring('industrial_iron'),
        B: 'kubejs:industrial_casing',
        C: 'kubejs:precise_machine',
        D: sheet('brass'),
        E: 'kubejs:industrial_iron_blade',
        F: sheet('industrial_iron'),
        G: 'create_connected:control_chip'
    })

    event.recipes.create.mechanical_crafting(
        Item.of('create_sa:portable_drill').enchant('minecraft:efficiency', 3),
        ['AA   ', 'DEFCB'],
        {
            A: 'kubejs:handle',
            B: 'kubejs:industrial_iron_drill_head',
            C: 'kubejs:steam_apparatus',
            D: 'kubejs:industrial_casing',
            E: 'kubejs:precise_machine',
            F: 'createdieselgenerators:engine_piston'
        }
    )

    event.recipes.create.mechanical_crafting('create_sa:block_picker', ['AA   ', 'DEDCB'], {
        A: 'kubejs:handle',
        B: 'create_sa:copper_magnet',
        C: block('copper'),
        D: 'create:copper_casing',
        E: 'kubejs:precise_machine'
    })

    event.recipes.create.mechanical_crafting('create_sa:grapplin_whisk', [' A ', 'BCB', 'DDD', 'DDD', ' E '], {
        A: 'kubejs:handle',
        B: sheet('zinc'),
        C: 'create:precision_mechanism',
        D: 'create:minecart_coupling',
        E: 'create:whisk'
    })
})

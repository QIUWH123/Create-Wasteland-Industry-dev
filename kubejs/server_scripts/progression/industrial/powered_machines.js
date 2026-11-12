// priority: 8197

ServerEvents.recipes(event => {
// Mechanical Crafting

    event.recipes.create.mechanical_crafting('vintageimprovements:centrifuge', ['ABA', 'CDC', 'AEA'], {
        A: spring('industrial_iron'),
        B: 'create:large_cogwheel',
        C: 'tfmg:hardened_planks',
        D: 'kubejs:andesite_machine',
        E: 'tfmg:steel_casing'
    })

    event.recipes.create.mechanical_crafting('tfmg:steel_distillation_controller', ['CAC', 'DFD', 'BEB'], {
        A: 'kubejs:industrial_pump',
        B: 'tfmg:steel_chemical_vat',
        C: 'kubejs:steel_mechanism',
        D: 'kubejs:heavy_machine',
        E: 'tfmg:heavy_machinery_casing',
        F: 'tfmg:steel_distillation_output'
    })

    event.recipes.create.mechanical_crafting('tfmg:surface_scanner', ['AAA', 'BCB', 'DED'], {
        A: 'kubejs:integrated_electron_tube',
        B: 'kubejs:steel_mechanism',
        C: 'kubejs:heavy_machine',
        D: ingot('steel'),
        E: 'tfmg:heavy_machinery_casing'
    })

    event.recipes.create.mechanical_crafting('tfmg:quad_potato_cannon', ['AGIHG', 'EFIHG', ' GA  '], {
        A: sheet('steel'),
        E: 'kubejs:steel_mechanism',
        F: 'kubejs:heavy_machine',
        H: 'kubejs:industrial_pump',
        G: ingot('cast_iron'),
        I: 'tfmg:steel_chemical_vat'
    })

    event.recipes.create.mechanical_crafting('vintageimprovements:helve_hammer', ['ABA  ', 'EFEHG', 'ADA  '], {
        A: sheet('steel'),
        B: ingot('steel'),
        D: 'tfmg:heavy_machinery_casing',
        E: 'kubejs:steel_mechanism',
        F: 'kubejs:heavy_machine',
        H: ingot('steel'),
        G: 'tfmg:pumpjack_hammer_head'
    })

    event.recipes.create.mechanical_crafting('tfmg:machine_input', ['A', 'B', 'C'], {
        A: 'create:shaft',
        B: 'kubejs:heavy_machine',
        C: 'tfmg:heavy_machinery_casing'
    })

    event.recipes.create.mechanical_crafting('tfmg:pumpjack_crank', ['A A', 'EFE', 'BDB'], {
        A: sheet('steel'),
        B: ingot('steel'),
        D: 'tfmg:heavy_machinery_casing',
        E: 'kubejs:steel_bearing',
        F: 'kubejs:heavy_machine'
    })

    event.recipes.create.mechanical_crafting('vintageimprovements:vacuum_chamber', ['BCB', 'EFE', 'ADA'], {
        A: 'tfmg:rubber_sheet',
        B: sheet('steel'),
        C: 'kubejs:steel_bearing',
        D: 'tfmg:plastic_pipe',
        E: 'kubejs:steel_mechanism',
        F: 'kubejs:heavy_machine'
    })

    event.recipes.create.mechanical_crafting(
        Item.of('create_sa:portable_drill').enchant('minecraft:efficiency', 5),
        ['AA   ', 'DEFCB'],
        {
            A: 'kubejs:handle',
            B: 'kubejs:steel_drill_head',
            C: 'kubejs:steam_apparatus',
            D: 'tfmg:heavy_machinery_casing',
            E: 'kubejs:heavy_machine',
            F: 'createdieselgenerators:engine_piston'
        }
    )
})

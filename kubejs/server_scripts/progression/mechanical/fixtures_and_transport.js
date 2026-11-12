// priority: 8099

ServerEvents.recipes(event => {
// Shaped

    event.shaped('minecraft:blast_furnace', ['BDB', 'DAD', 'CCC'], {
        A: 'minecraft:furnace',
        B: sheet('iron'),
        C: ingot('andesite_alloy'),
        D: sheet('andesite_alloy')
    })

    event.shaped('minecraft:stick', ['A', 'A'], {
        A: 'createdieselgenerators:wood_chip'
    })

    event.shaped('kubejs:wood_sheet_mold', ['A A', 'AAA'], {
        A: 'createdieselgenerators:wood_chip'
    })

    event.shaped('kubejs:synthetic_feather', [' A ', 'AAA', 'ABA'], {
        A: 'tfmg:synthetic_string',
        B: 'minecraft:stick'
    })

    event.shaped('minecraft:minecart', ['A A', 'AAA'], {
        A: sheet('iron')
    })

    event.shaped('minecraft:hopper', ['A A', 'ABA', ' A '], {
        A: sheet('iron'),
        B: 'create:filter'
    })

    event.shaped('minecraft:cauldron', ['B B', 'B B', 'ABA'], {
        A: ingot('iron'),
        B: sheet('iron')
    })

    event.shaped('create:mechanical_pump', ['ABC'], {
        A: 'kubejs:andesite_bearing',
        B: 'create:fluid_pipe',
        C: 'create:propeller'
    })

    event.shaped('create:portable_storage_interface', ['AB'], {
        A: 'kubejs:andesite_machine',
        B: 'create:chute'
    })

    if (Platform.isLoaded('geode_plus')) {
        event.shaped('geode_plus:nether_quartz_crystal_block', ['AA', 'AA'], {
            A: 'minecraft:quartz'
        })
    }

    event.shaped('2x minecraft:oak_trapdoor', ['AAA', 'AAA'], {
        A: 'createdieselgenerators:chip_wood_block'
    })

    event.shaped('3x minecraft:oak_sign', ['AAA', 'AAA', ' B '], {
        A: 'createdieselgenerators:chip_wood_block',
        B: 'minecraft:stick'
    })

    event.shaped('create_power_loader:andesite_chunk_loader', ['EAE', 'ABA', 'CDC'], {
        A: '#cwi:glass1',
        B: 'kubejs:andesite_bearing',
        C: 'create:andesite_casing',
        D: 'kubejs:andesite_machine',
        E: sheet('andesite_alloy')
    })
})

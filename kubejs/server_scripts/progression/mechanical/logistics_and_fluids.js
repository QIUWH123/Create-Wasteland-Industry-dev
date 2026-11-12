// priority: 8096

ServerEvents.recipes(event => {
    event.shaped('create:package_frogport', ['A', 'B', 'C'], {
        A: sheet('andesite_alloy'),
        B: 'create:item_vault',
        C: 'kubejs:andesite_machine'
    })

    event.shaped('create:fluid_tank', ['A', 'B', 'A'], {
        A: sheet('copper'),
        B: '#cwi:glass1'
    })

    event.shaped('create_connected:fluid_vessel', ['ABA'], {
        A: sheet('copper'),
        B: '#cwi:glass1'
    })

    event.shaped('create:packager', [' A ', 'ABA', 'DCD'], {
        A: sheet('andesite_alloy'),
        B: 'create:cardboard_block',
        C: 'kubejs:andesite_machine',
        D: 'minecraft:redstone'
    })

    event.shaped('rubberworks:sapper', ['DDE', 'ABC', 'DDE'], {
        A: 'create:cogwheel',
        B: 'kubejs:andesite_machine',
        C: 'create:fluid_pipe',
        D: sheet('andesite_alloy'),
        E: rod('andesite_alloy')
    })

    event.shaped('create:steam_engine', ['EAE', 'DBD', 'DCD'], {
        A: sheet('iron'),
        B: ingot('iron'),
        C: 'create:fluid_tank',
        D: sheet('copper'),
        E: '#cwi:rubbers'
    })

    event.shaped('create:item_drain', ['A', 'B'], {
        A: '#cwi:rubbers',
        B: 'create:copper_casing'
    })

    event.shaped('minecraft:stonecutter', ['A', 'B'], {
        A: sheet('iron'),
        B: 'minecraft:stone'
    })

    event.shaped('create:mechanical_saw', ['A', 'B'], {
        A: sheet('iron'),
        B: 'kubejs:andesite_machine'
    })

    event.shaped('kubejs:capping_head', ['A', 'B'], {
        A: 'create:shaft',
        B: '#cwi:rubber_blocks'
    })

    event.shaped('vintageimprovements:belt_grinder', ['A', 'B'], {
        A: 'vintageimprovements:grinder_belt',
        B: 'kubejs:andesite_machine'
    })

    event.shaped('create:spout', ['A', 'B'], {
        A: 'create:copper_casing',
        B: '#cwi:rubbers'
    })

    event.shaped('create:hose_pulley', ['A', 'B', 'C'], {
        A: 'create:copper_casing',
        B: '#cwi:rubber_blocks',
        C: sheet('copper')
    })
})

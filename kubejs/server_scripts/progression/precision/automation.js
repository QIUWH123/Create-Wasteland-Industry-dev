// priority: 7999

ServerEvents.recipes(event => {
    event.shaped('create_connected:inventory_access_port', ['AB', 'CD'], {
        A: 'kubejs:integrated_electron_tube',
        B: sheet('brass'),
        C: 'kubejs:precise_machine',
        D: 'create:brass_funnel'
    })

    event.shaped('kubejs:rubber_hand', ['A', 'B'], {
        A: '#cwi:rubbers',
        B: ingot('andesite_alloy')
    })

    event.shaped('create:deployer', ['A', 'B', 'C'], {
        A: 'create_connected:control_chip',
        B: 'create:brass_casing',
        C: 'kubejs:rubber_hand'
    })

    event.shaped('create:brass_funnel', ['A', 'B', 'C'], {
        A: 'create_connected:control_chip',
        B: sheet('brass'),
        C: '#cwi:rubbers'
    })

    event.shaped('2x create:brass_tunnel', ['AD', 'BB', 'CC'], {
        A: 'create_connected:control_chip',
        B: sheet('brass'),
        C: '#cwi:rubbers',
        D: 'create:electron_tube'
    })

    event.shaped('create:elevator_pulley', ['A', 'B', 'C'], {
        A: 'kubejs:precise_machine',
        B: '#cwi:rubber_blocks',
        C: 'create:sturdy_sheet'
    })

    event.shaped('create:smart_chute', ['A', 'B', 'C'], {
        A: sheet('brass'),
        B: 'create:chute',
        C: 'create_connected:control_chip'
    })

    event.shaped('3x create:mechanical_crafter', ['A', 'B', 'C'], {
        A: 'create_connected:control_chip',
        B: 'kubejs:precise_machine',
        C: 'create:brass_casing'
    })

    event.shaped('vintageimprovements:vibrating_table', ['ABA', 'ACA'], {
        A: spring('iron'),
        B: 'kubejs:andesite_bearing',
        C: 'kubejs:andesite_machine'
    })

    event.shaped('create_connected:inventory_bridge', ['ABA'], {
        A: 'create_connected:inventory_access_port',
        B: 'create:brass_casing'
    })
})

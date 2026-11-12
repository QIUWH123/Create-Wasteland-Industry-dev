// priority: 8097

ServerEvents.recipes(event => {
    event.shaped('kubejs:andesite_machine', ['ECE', 'DAD', 'EBE'], {
        A: 'kubejs:andesite_bearing',
        B: 'create:andesite_casing',
        C: 'create:large_cogwheel',
        D: 'create:cogwheel',
        E: 'create:shaft'
    })

    event.shaped('create:windmill_bearing', ['ECE', 'ABA', 'EDE'], {
        A: sheet('zinc'),
        B: 'kubejs:andesite_machine',
        C: 'kubejs:andesite_bearing',
        D: 'create:shaft',
        E: sheet('andesite_alloy')
    })

    event.shaped('create:sail_frame', ['BAB', 'A A', 'BAB'], {
        A: 'minecraft:stick',
        B: '#cwi:string'
    })

    event.shaped('kubejs:andesite_bearing', [' A ', 'ABA', ' A '], {
        A: sheet('andesite_alloy'),
        B: 'create:shaft'
    })

    event.shaped('minecraft:observer', ['ABC'], {
        A: 'create:rose_quartz',
        B: 'kubejs:andesite_machine',
        C: 'create:filter'
    })

    event.shaped('create:rope_pulley', ['A', 'B', 'C'], {
        A: 'kubejs:andesite_machine',
        B: 'farmersdelight:rope',
        C: sheet('iron')
    })

    event.shaped('create:mechanical_press', ['A', 'B', 'C'], {
        A: 'create:piston_extension_pole',
        B: 'kubejs:andesite_machine',
        C: block('iron')
    })

    event.shaped('ratatouille:mechanical_demolder', ['A', 'B', 'C'], {
        A: 'create:piston_extension_pole',
        B: 'kubejs:andesite_machine',
        C: 'minecraft:slime_ball'
    })

    event.shaped('vintageimprovements:curving_press', ['D', 'C', 'B'], {
        B: 'kubejs:andesite_bearing',
        C: 'kubejs:andesite_machine',
        D: 'create:piston_extension_pole'
    })

    event.shaped('create:mechanical_mixer', ['A', 'B', 'C'], {
        A: 'create:piston_extension_pole',
        B: 'kubejs:andesite_machine',
        C: 'create:whisk'
    })
})

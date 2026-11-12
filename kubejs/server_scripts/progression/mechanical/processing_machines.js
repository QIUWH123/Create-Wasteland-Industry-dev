// priority: 8098

ServerEvents.recipes(event => {
    event.shaped('createaddition:rolling_mill', ['ABA', 'CBC', 'CDC'], {
        A: sheet('andesite_alloy'),
        B: 'create:shaft',
        C: ingot('andesite_alloy'),
        D: 'create:andesite_casing'
    })

    event.shaped('create:crushing_wheel', ['ABA', 'BCB', 'ABA'], {
        A: 'minecraft:stick',
        B: ingot('andesite_alloy'),
        C: block('andesite_alloy')
    })

    event.shaped('create:depot', ['A', 'B'], {
        A: sheet('andesite_alloy'),
        B: 'create:andesite_casing'
    })

    event.shaped('create:millstone', ['A', 'B', 'C'], {
        A: 'create:cogwheel',
        B: '#minecraft:planks',
        C: block('andesite_alloy')
    })

    event.shaped('createdieselgenerators:bulk_fermenter', ['A', 'B', 'A'], {
        A: sheet('andesite_alloy'),
        B: 'create:fluid_tank'
    })

    event.shaped('createdieselgenerators:basin_lid', [' B ', 'AAA'], {
        A: sheet('andesite_alloy'),
        B: 'minecraft:clock'
    })

    event.shaped('createmetallurgy:foundry_lid', [' B ', 'CCC', 'A A'], {
        A: sheet('andesite_alloy'),
        B: 'minecraft:clock',
        C: ingot('andesite_alloy')
    })

    event.shaped('create:basin', ['A A', 'AAA'], {
        A: ingot('andesite_alloy')
    })

    event.shaped('createdieselgenerators:hammer', ['  A', ' B ', 'C  '], {
        A: sheet('iron'),
        B: rod('iron'),
        C: 'minecraft:stick'
    })

    event.shaped('create:propeller', [' A ', 'ABA', ' A '], {
        A: sheet('iron'),
        B: ingot('iron')
    })

    event.shaped('create:whisk', [' B ', 'ABA', 'AAA'], {
        A: sheet('iron'),
        B: ingot('iron')
    })
})

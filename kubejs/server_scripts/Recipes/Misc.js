ServerEvents.recipes(event => {

    event.shapeless(
        'kubejs:ashen_depleted_dirt',
        [
            'kubejs:dark_ash',
            'kubejs:depleted_dirt'
        ]
    )

    event.shapeless(
        'kubejs:depleted_dirt',
        [
            '2x kubejs:ash',
            'kubejs:pebbles',
            'minecraft:sand'
        ]
    )

    event.shapeless(
        '4x kubejs:sand_pile',
        'minecraft:sand'
    )

    event.shapeless(
        'minecraft:sand',
        '4x kubejs:sand_pile'
    )

    event.shapeless(
        '4x kubejs:pebbles',
        'minecraft:cobblestone'
    )

    event.shapeless(
        'minecraft:cobblestone',
        '4x kubejs:pebbles'
    )

    event.shaped(
        'minecraft:anvil',
        [
            'AAA',
            ' B ',
            'BBB'
        ],
        {
            A: block('industrial_iron'),
            B: ingot('industrial_iron')
        }
    )

    event.shaped(
        'minecraft:lightning_rod',
        [
            'A',
            'B',
            'B'
        ],
        {
            A: ingot('copper'),
            B: rod('copper')
        }
    )

    global.pipePileDefinitions.forEach(([pipeId, texturePath, hardness, resistance, soundType, miningType, toolLevel, pipes]) => {

        event.shapeless(`kubejs:small_pile_of_${pipeId}_pipes`, `2x ${pipes}`)
        event.shapeless(`kubejs:pile_of_${pipeId}_pipes`, `3x ${pipes}`)
        event.shapeless(`kubejs:pile_of_${pipeId}_pipes`, [`${pipes}`, `kubejs:small_pile_of_${pipeId}_pipes`])
        event.shapeless(`kubejs:large_pile_of_${pipeId}_pipes`, `4x ${pipes}`)
        event.shapeless(`kubejs:large_pile_of_${pipeId}_pipes`, [`2x ${pipes}`, `kubejs:small_pile_of_${pipeId}_pipes`])
        event.shapeless(`kubejs:large_pile_of_${pipeId}_pipes`, `2x kubejs:small_pile_of_${pipeId}_pipes`)
        event.shapeless(`kubejs:large_pile_of_${pipeId}_pipes`, [`${pipes}`, `kubejs:pile_of_${pipeId}_pipes`])
    })

})

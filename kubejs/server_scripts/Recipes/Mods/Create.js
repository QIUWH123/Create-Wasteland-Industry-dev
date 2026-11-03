ServerEvents.recipes(event => {
    const hasFluidMod = Platform.isLoaded('fluid')

    if (hasFluidMod) {
        event.shapeless(
            'fluid:fluid_manifest',
            'fluid:fluid_manifest'
        )
    }

    event.shapeless(
        '3x create:shaft',
        'kubejs:small_pile_of_shafts'
    )

    event.shapeless(
        '8x create:shaft',
        'kubejs:pile_of_shafts'
    )

    event.shapeless(
        '14x create:shaft',
        'kubejs:large_pile_of_shafts'
    )

    event.shapeless(
        'kubejs:small_pile_of_shafts',
        '3x create:shaft'
    )

    event.shapeless(
        'kubejs:pile_of_shafts',
        '8x create:shaft'
    )

    event.shapeless(
        'kubejs:pile_of_shafts',
        [
            'kubejs:small_pile_of_shafts',
            '5x create:shaft'
        ]
    )

    event.shapeless(
        'kubejs:pile_of_shafts',
        [
            '2x kubejs:small_pile_of_shafts',
            '2x create:shaft'
        ]
    )

    // These original bulk recipes exceed the crafting grid's nine slots.
    event.recipes.create.mixing(
        'kubejs:large_pile_of_shafts',
        '14x create:shaft'
    ).id('cwi:mixing/large_pile_of_shafts_from_shafts')

    event.recipes.create.mixing(
        'kubejs:large_pile_of_shafts',
        [
            'kubejs:small_pile_of_shafts',
            '12x create:shaft'
        ]
    ).id('cwi:mixing/large_pile_of_shafts_from_small_pile_and_shafts')

    event.shapeless(
        'kubejs:large_pile_of_shafts',
        [
            'kubejs:pile_of_shafts',
            '6x create:shaft'
        ]
    )

    event.shapeless(
        'kubejs:large_pile_of_shafts',
        [
            'kubejs:pile_of_shafts',
            'kubejs:small_pile_of_shafts',
            '3x create:shaft'
        ]
    )

    event.shapeless(
        'kubejs:large_pile_of_shafts',
        [
            'kubejs:pile_of_shafts',
            '2x kubejs:small_pile_of_shafts',
        ]
    )

    event.recipes.create.mixing(
        'kubejs:large_pile_of_shafts',
        [
            '2x kubejs:small_pile_of_shafts',
            '8x create:shaft'
        ]
    ).id('cwi:mixing/large_pile_of_shafts_from_two_small_piles_and_shafts')

    event.shapeless(
        'kubejs:large_pile_of_shafts',
        [
            '3x kubejs:small_pile_of_shafts',
            '5x create:shaft'
        ]
    )

    event.shapeless(
        'kubejs:large_pile_of_shafts',
        [
            '4x kubejs:small_pile_of_shafts',
            '2x create:shaft'
        ]
    )

    event.shaped(
        'tfmg:lithium_torch',
        [
            'A',
            'B'
        ],
        {
            A: powder('lithium'),
            B: rod('aluminum')
        }
    )

    event.shaped(
        'create:filter',
        [
            'ABA'
        ],
        {
            A: rod('andesite_alloy'),
            B: 'kubejs:net'
        }
    )

    event.shaped(
        'create:attribute_filter',
        [
            'ABA'
        ],
        {
            A: rod('brass'),
            B: 'kubejs:net'
        }
    )

    if (hasFluidMod) {
        event.shaped(
            'fluid:fluid_manifest',
            [
                'ABA'
            ],
            {
                A: rod('copper'),
                B: 'kubejs:net'
            }
        )

        event.shaped(
            'fluid:can_filler',
            [
                ' A ',
                'ABA',
                'DCD'
            ],
            {
                A: sheet('copper'),
                B: '#cwi:rubber_blocks',
                C: 'kubejs:andesite_machine',
                D: 'minecraft:redstone'
            }
        )

        event.shaped(
            'fluid:smart_fluid_interface',
            [
                'A',
                'B',
                'C'
            ],
            {
                A: sheet('brass'),
                B: 'fluid:fluid_interface',
                C: 'create_connected:control_chip'
            }
        )

        event.shaped(
            'fluid:smart_gutter_outlet',
            [
                'A',
                'B',
                'C'
            ],
            {
                A: sheet('brass'),
                B: 'fluid:gutter_outlet',
                C: 'create_connected:control_chip'
            }
        )

        event.shaped(
            'fluid:fluid_interface',
            [
                'ABC'
            ],
            {
                A: ingot('copper'),
                B: '#cwi:rubbers',
                C: sheet('copper')
            }
        )

        event.shaped(
            'fluid:communicating_vessel',
            [
                'BCB',
                'ADA',
                'BCB'
            ],
            {
                A: '#cwi:rubbers',
                B: rod('iron'),
                C: sheet('copper'),
                D: 'create:fluid_pipe'
            }
        )

        event.shaped(
            'fluid:smart_fluid_interface',
            [
                ' D ',
                'ABC',
                ' E '
            ],
            {
                A: ingot('copper'),
                B: '#cwi:rubbers',
                C: sheet('copper'),
                D: sheet('brass'),
                E: 'create_connected:control_chip'
            }
        )
    }

    event.shaped(
        'create:schematicannon',
        [
            'ABA',
            'FCF',
            'EDE'
        ],
        {
            A: sheet('andesite_alloy'),
            B: 'create:basin',
            C: 'kubejs:andesite_machine',
            D: 'kubejs:andesite_bearing',
            E: '#cwi:cobbled_stones',
            F: '#minecraft:logs'
        }
    )

    event.shaped(
        'create_connected:dashboard',
        [
            'A',
            'B'
        ],
        {
            A: 'create:display_board',
            B: 'kubejs:precise_machine'
        }
    )

    event.recipes.create.mechanical_crafting(
        'kubejs:steel_pipe',
        [
            '   CB',
            '  ABC',
            ' ABA ',
            'CBA  ',
            'BC   '
        ],
        {
            A: 'tfmg:rebar',
            B: 'tfmg:rebar_pile',
            C: '#cwi:rubbers'
        }
    )

    event.recipes.create.mechanical_crafting(
        'kubejs:steel_shield',
        [
            'ABA',
            'ACA',
            'ABA'
        ],
        {
            A: sheet('steel'),
            B: 'tfmg:steel_casing',
            C: 'kubejs:quality_tool_handle'
        }
    )

    event.recipes.create.mechanical_crafting(
        'kubejs:stainless_steel_shield',
        [
            'ABA',
            'ACA',
            'ABA'
        ],
        {
            A: sheet('stainless_steel'),
            B: 'kubejs:stainless_steel_casing',
            C: 'kubejs:quality_tool_handle'
        }
    )

    // Ash Brick

    event.recipes.create.mixing('kubejs:ash_brick', ['kubejs:ash', 'minecraft:clay_ball'])

    event.shapeless(
        'kubejs:ash_brick',
        [
            '2x kubejs:ash',
            'minecraft:clay_ball'
        ]
    ).id('cwi:crafting_table/ash_brick_manual_only')

    event.shaped(
        'kubejs:ash_bricks',
        [
            'AA',
            'AA'
        ],
        {
            A: 'kubejs:ash_brick'
        }
    )
})

// priority: 7994

ServerEvents.recipes(event => {
// Sequenced Assembly

    event.recipes.create
        .sequenced_assembly('3x create:track', sheet('industrial_iron'), [
            event.recipes.create.deploying('create:incomplete_track', ['create:incomplete_track', rod('bronze')]),
            event.recipes.create.pressing('create:incomplete_track', 'create:incomplete_track'),
            event.recipes.create.pressing('create:incomplete_track', 'create:incomplete_track')
        ])
        .transitionalItem('create:incomplete_track')
        .loops(2)

    event.recipes.create
        .sequenced_assembly('3x create:track', 'create:sturdy_sheet', [
            event.recipes.create.deploying('create:incomplete_track', ['create:incomplete_track', rod('bronze')]),
            event.recipes.create.pressing('create:incomplete_track', 'create:incomplete_track'),
            event.recipes.create.pressing('create:incomplete_track', 'create:incomplete_track')
        ])
        .transitionalItem('create:incomplete_track')
        .loops(2)

    event.recipes.create
        .sequenced_assembly('create:sturdy_sheet', 'kubejs:heated_powdered_obsidian', [
            event.recipes.createaddition.rolling(
                'create:unprocessed_obsidian_sheet',
                'create:unprocessed_obsidian_sheet'
            ),
            event.recipes.create.pressing('create:unprocessed_obsidian_sheet', 'create:unprocessed_obsidian_sheet'),
            event.recipes.create.filling('create:unprocessed_obsidian_sheet', [
                'create:unprocessed_obsidian_sheet',
                Fluid('500x #cwi:water')
            ])
        ])
        .transitionalItem('create:unprocessed_obsidian_sheet')
        .loops(3)

    event.recipes.create
        .sequenced_assembly('kubejs:quality_sealed_wood', 'kubejs:polished_sealed_wood', [
            event.recipes.create.pressing(
                'kubejs:incomplete_quality_sealed_wood',
                'kubejs:incomplete_quality_sealed_wood'
            ),
            event.recipes.create.pressing(
                'kubejs:incomplete_quality_sealed_wood',
                'kubejs:incomplete_quality_sealed_wood'
            ),
            event.recipes.create.pressing(
                'kubejs:incomplete_quality_sealed_wood',
                'kubejs:incomplete_quality_sealed_wood'
            )
        ])
        .transitionalItem('kubejs:incomplete_quality_sealed_wood')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('kubejs:control_chip', sheet('brass'), [
            event.recipes.create.cutting('kubejs:incomplete_control_chip', 'kubejs:incomplete_control_chip'),
            event.recipes.create.deploying('kubejs:incomplete_control_chip', [
                'kubejs:incomplete_control_chip',
                'create:electron_tube'
            ]),
            event.recipes.create.filling('kubejs:incomplete_control_chip', [
                'kubejs:incomplete_control_chip',
                Fluid('25x kubejs:molten_sticky_resin')
            ]),
            event.recipes.create.filling('kubejs:incomplete_control_chip', [
                'kubejs:incomplete_control_chip',
                Fluid('100x kubejs:redstone_acid')
            ])
        ])
        .transitionalItem('kubejs:incomplete_control_chip')
        .loops(1)

    event.recipes.create
        .sequenced_assembly(
            [
                Item('create:precision_mechanism').withWeight(0.9),
                Item(ingot('brass')).withWeight(0.05),
                Item(powder('brass')).withWeight(0.02),
                Item(nugget('brass')).withWeight(0.03)
            ],
            sheet('brass'),
            [
                event.recipes.create.deploying('create:incomplete_precision_mechanism', [
                    'create:incomplete_precision_mechanism',
                    wire('brass')
                ]),
                event.recipes.create.deploying('create:incomplete_precision_mechanism', [
                    'create:incomplete_precision_mechanism',
                    nugget('brass')
                ]),
                event.recipes.create.deploying('create:incomplete_precision_mechanism', [
                    'create:incomplete_precision_mechanism',
                    'tfmg:screwdriver'
                ])
            ]
        )
        .transitionalItem('create:incomplete_precision_mechanism')
        .loops(3)

    event.recipes.create
        .sequenced_assembly(
            [
                Item('kubejs:steam_apparatus').withWeight(0.9),
                Item(ingot('bronze')).withWeight(0.05),
                Item(powder('bronze')).withWeight(0.02),
                Item(nugget('bronze')).withWeight(0.03)
            ],
            sheet('bronze'),
            [
                event.recipes.create.deploying('kubejs:incomplete_steam_apparatus', [
                    'kubejs:incomplete_steam_apparatus',
                    wire('bronze')
                ]),
                event.recipes.create.deploying('kubejs:incomplete_steam_apparatus', [
                    'kubejs:incomplete_steam_apparatus',
                    rod('bronze')
                ]),
                event.recipes.create.deploying('kubejs:incomplete_steam_apparatus', [
                    'kubejs:incomplete_steam_apparatus',
                    'createdieselgenerators:engine_piston'
                ]),
                event.recipes.create.deploying('kubejs:incomplete_steam_apparatus', [
                    'kubejs:incomplete_steam_apparatus',
                    'tfmg:screwdriver'
                ])
            ]
        )
        .transitionalItem('kubejs:incomplete_steam_apparatus')
        .loops(2)

    event.recipes.create
        .sequenced_assembly('kubejs:precise_machine', 'create:brass_casing', [
            event.recipes.create.deploying('kubejs:incomplete_precise_machine', [
                'kubejs:incomplete_precise_machine',
                'create:precision_mechanism'
            ]),
            event.recipes.create.filling('kubejs:incomplete_precise_machine', [
                'kubejs:incomplete_precise_machine',
                Fluid('250x kubejs:redstone_acid')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_precise_machine', [
                'kubejs:incomplete_precise_machine',
                'create:electron_tube'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_precise_machine', [
                'kubejs:incomplete_precise_machine',
                'tfmg:screwdriver'
            ])
        ])
        .transitionalItem('kubejs:incomplete_precise_machine')
        .loops(1)
})

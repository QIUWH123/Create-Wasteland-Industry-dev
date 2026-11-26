// priority: 7274

ServerEvents.recipes(event => {
    event.recipes.create
        .sequenced_assembly('kubejs:soaked_depleted_dirt', 'kubejs:depleted_dirt', [
            event.recipes.create.filling('kubejs:wet_depleted_dirt', [
                'kubejs:wet_depleted_dirt',
                Fluid('250x minecraft:water')
            ]),
            event.recipes.create.filling('kubejs:wet_depleted_dirt', [
                'kubejs:wet_depleted_dirt',
                Fluid('250x minecraft:water')
            ]),
            event.recipes.create.filling('kubejs:wet_depleted_dirt', [
                'kubejs:wet_depleted_dirt',
                Fluid('250x minecraft:water')
            ])
        ])
        .transitionalItem('kubejs:wet_depleted_dirt')
        .loops(1)

    event.recipes.create
        .sequenced_assembly(
            [
                'kubejs:dust-covered_seeds',
                'kubejs:dry_beetroot_seeds',
                'kubejs:dry_wheat_seeds',
                'kubejs:dry_melon_seeds',
                'kubejs:dry_pumpkin_seeds',
                'kubejs:dry_tomato_seeds',
                'kubejs:dry_cabbage_seeds',
                'kubejs:ash'
            ],
            'kubejs:dust-covered_seeds',
            [
                event.recipes.create.filling('kubejs:dust-covered_seeds', [
                    'kubejs:dust-covered_seeds',
                    Fluid('50x minecraft:water')
                ])
            ]
        )
        .transitionalItem('kubejs:dust-covered_seeds')
        .loops(3)

    event.recipes.create
        .sequenced_assembly(
            [
                'kubejs:dust-covered_seeds',
                'kubejs:dry_beetroot_seeds',
                'kubejs:dry_wheat_seeds',
                'kubejs:dry_melon_seeds',
                'kubejs:dry_pumpkin_seeds',
                'kubejs:dry_tomato_seeds',
                'kubejs:dry_cabbage_seeds'
            ],
            'kubejs:dust-covered_seeds',
            [
                event.recipes.vintageimprovements
                    .vibrating(['kubejs:dust-covered_seeds'], 'kubejs:dust-covered_seeds')
                    .processingTime(200)
            ]
        )
        .transitionalItem('kubejs:dust-covered_seeds')
        .loops(1)
})

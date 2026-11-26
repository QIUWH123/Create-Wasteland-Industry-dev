// priority: 8195

ServerEvents.recipes(event => {
    event.recipes.create
        .sequenced_assembly('createmetallurgy:industrial_crucible', 'tfmg:blast_furnace_reinforcement', [
            event.recipes.create.pressing(
                'createmetallurgy:incomplete_industrial_crucible',
                'createmetallurgy:incomplete_industrial_crucible'
            ),
            event.recipes.vintageimprovements.turning(
                'createmetallurgy:incomplete_industrial_crucible',
                'createmetallurgy:incomplete_industrial_crucible'
            ),
            event.recipes.vintageimprovements
                .curving(
                    ['createmetallurgy:incomplete_industrial_crucible'],
                    'createmetallurgy:incomplete_industrial_crucible'
                )
                .itemAsHead(block('steel')),
            event.recipes.create.filling('createmetallurgy:incomplete_industrial_crucible', [
                'createmetallurgy:incomplete_industrial_crucible',
                Fluid(molten('steel', 200))
            ]),
            event.recipes.vintageimprovements
                .polishing(
                    ['createmetallurgy:incomplete_industrial_crucible'],
                    'createmetallurgy:incomplete_industrial_crucible'
                )
                .speedLimits(3)
                .processingTime(60)
        ])
        .transitionalItem('createmetallurgy:incomplete_industrial_crucible')
        .loops(3)

    event.recipes.create
        .sequenced_assembly('createmetallurgy:industrial_crucible', 'tfmg:blast_furnace_reinforcement', [
            event.recipes.vintageimprovements
                .hammering(
                    ['createmetallurgy:incomplete_industrial_crucible'],
                    ['createmetallurgy:incomplete_industrial_crucible']
                )
                .hammerBlows(3),
            event.recipes.vintageimprovements.turning(
                'createmetallurgy:incomplete_industrial_crucible',
                'createmetallurgy:incomplete_industrial_crucible'
            ),
            event.recipes.vintageimprovements
                .curving(
                    ['createmetallurgy:incomplete_industrial_crucible'],
                    'createmetallurgy:incomplete_industrial_crucible'
                )
                .itemAsHead(block('steel')),
            event.recipes.create.filling('createmetallurgy:incomplete_industrial_crucible', [
                'createmetallurgy:incomplete_industrial_crucible',
                Fluid(molten('steel', 200))
            ]),
            event.recipes.vintageimprovements
                .polishing(
                    ['createmetallurgy:incomplete_industrial_crucible'],
                    'createmetallurgy:incomplete_industrial_crucible'
                )
                .speedLimits(3)
                .processingTime(60)
        ])
        .transitionalItem('createmetallurgy:incomplete_industrial_crucible')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('kubejs:heavy_machine', 'tfmg:heavy_machinery_casing', [
            event.recipes.create.filling('kubejs:incomplete_heavy_machine', [
                'kubejs:incomplete_heavy_machine',
                Fluid('1000x createdieselgenerators:plant_oil')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_heavy_machine', [
                'kubejs:incomplete_heavy_machine',
                'kubejs:steel_mechanism'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_heavy_machine', [
                'kubejs:incomplete_heavy_machine',
                'kubejs:steel_bearing'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_heavy_machine', [
                'kubejs:incomplete_heavy_machine',
                'kubejs:industrial_pump'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_heavy_machine', [
                'kubejs:incomplete_heavy_machine',
                sheet('steel')
            ])
        ])
        .transitionalItem('kubejs:incomplete_heavy_machine')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('kubejs:heavy_machine', 'tfmg:heavy_machinery_casing', [
            event.recipes.create.filling('kubejs:incomplete_heavy_machine', [
                'kubejs:incomplete_heavy_machine',
                Fluid('100x kubejs:lubrication_oil')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_heavy_machine', [
                'kubejs:incomplete_heavy_machine',
                'kubejs:steel_mechanism'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_heavy_machine', [
                'kubejs:incomplete_heavy_machine',
                'kubejs:steel_bearing'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_heavy_machine', [
                'kubejs:incomplete_heavy_machine',
                'kubejs:industrial_pump'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_heavy_machine', [
                'kubejs:incomplete_heavy_machine',
                sheet('steel')
            ])
        ])
        .transitionalItem('kubejs:incomplete_heavy_machine')
        .loops(1)

    event.recipes.create
        .sequenced_assembly(
            [Item('kubejs:steel_armor_safe').withWeight(0.5), Item('kubejs:second_package').withWeight(0.5)],
            'kubejs:steel_armor_safe',
            [
                event.recipes.vintageimprovements
                    .hammering(['kubejs:steel_armor_safe'], ['kubejs:steel_armor_safe'])
                    .hammerBlows(3),
                event.recipes.vintageimprovements
                    .hammering(['kubejs:steel_armor_safe'], ['kubejs:steel_armor_safe'])
                    .hammerBlows(3),
                event.recipes.vintageimprovements
                    .hammering(['kubejs:steel_armor_safe'], ['kubejs:steel_armor_safe'])
                    .hammerBlows(3)
            ]
        )
        .transitionalItem('kubejs:steel_armor_safe')
        .loops(2)

    event.recipes.create
        .sequenced_assembly('kubejs:engine_cylinder', ingot('iron'), [
            event.recipes.vintageimprovements.turning(
                'kubejs:incomplete_engine_cylinder',
                'kubejs:incomplete_engine_cylinder'
            ),
            event.recipes.create.filling('kubejs:incomplete_engine_cylinder', [
                'kubejs:incomplete_engine_cylinder',
                Fluid('25x kubejs:lubrication_oil')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_engine_cylinder', [
                'kubejs:incomplete_engine_cylinder',
                sheet('iron')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_engine_cylinder', [
                'kubejs:incomplete_engine_cylinder',
                'tfmg:screwdriver'
            ])
        ])
        .transitionalItem('kubejs:incomplete_engine_cylinder')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('kubejs:steel_fuel_injector', ingot('steel'), [
            event.recipes.vintageimprovements.turning(
                'kubejs:incomplete_steel_fuel_injector',
                'kubejs:incomplete_steel_fuel_injector'
            ),
            event.recipes.create.filling('kubejs:incomplete_steel_fuel_injector', [
                'kubejs:incomplete_steel_fuel_injector',
                Fluid('25x kubejs:lubrication_oil')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_fuel_injector', [
                'kubejs:incomplete_steel_fuel_injector',
                'tfmg:steel_pipe'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_fuel_injector', [
                'kubejs:incomplete_steel_fuel_injector',
                'kubejs:steel_ring'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_fuel_injector', [
                'kubejs:incomplete_steel_fuel_injector',
                'tfmg:screwdriver'
            ])
        ])
        .transitionalItem('kubejs:incomplete_steel_fuel_injector')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('createdieselgenerators:diesel_engine', 'kubejs:heavy_machine', [
            event.recipes.create.deploying('kubejs:incomplete_diesel_engine', [
                'kubejs:incomplete_diesel_engine',
                sheet('steel')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_diesel_engine', [
                'kubejs:incomplete_diesel_engine',
                'kubejs:steel_fuel_injector'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_diesel_engine', [
                'kubejs:incomplete_diesel_engine',
                'kubejs:engine_cylinder'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_diesel_engine', [
                'kubejs:incomplete_diesel_engine',
                'kubejs:engine_cylinder'
            ]),
            event.recipes.create.filling('kubejs:incomplete_diesel_engine', [
                'kubejs:incomplete_diesel_engine',
                Fluid('50x kubejs:lubrication_oil')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_diesel_engine', [
                'kubejs:incomplete_diesel_engine',
                'tfmg:screwdriver'
            ])
        ])
        .transitionalItem('kubejs:incomplete_diesel_engine')
        .loops(2)

    event.recipes.create
        .sequenced_assembly('createdieselgenerators:large_diesel_engine', 'createdieselgenerators:diesel_engine', [
            event.recipes.create.deploying('kubejs:incomplete_large_diesel_engine', [
                'kubejs:incomplete_large_diesel_engine',
                sheet('steel')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_large_diesel_engine', [
                'kubejs:incomplete_large_diesel_engine',
                'kubejs:industrial_pump'
            ])
        ])
        .transitionalItem('kubejs:incomplete_large_diesel_engine')
        .loops(2)
})

// priority: 8196

ServerEvents.recipes(event => {
// Sequenced Assembly

    event.recipes.create
        .sequenced_assembly(ingot('cast_iron'), 'kubejs:heated_industrial_iron_ingot', [
            event.recipes.createaddition.rolling(
                'kubejs:incomplete_cast_iron_ingot',
                'kubejs:incomplete_cast_iron_ingot'
            ),
            event.recipes.create.pressing('kubejs:incomplete_cast_iron_ingot', 'kubejs:incomplete_cast_iron_ingot'),
            event.recipes.create.pressing('kubejs:incomplete_cast_iron_ingot', 'kubejs:incomplete_cast_iron_ingot'),
            event.recipes.create.filling('kubejs:incomplete_cast_iron_ingot', [
                'kubejs:incomplete_cast_iron_ingot',
                Fluid('500x #cwi:water')
            ]),
            event.recipes.vintageimprovements
                .polishing(['kubejs:incomplete_cast_iron_ingot'], 'kubejs:incomplete_cast_iron_ingot')
                .speedLimits(3)
                .processingTime(20)
        ])
        .transitionalItem('kubejs:incomplete_cast_iron_ingot')
        .loops(3)

    event.recipes.create
        .sequenced_assembly('kubejs:harden_wood', 'kubejs:quality_sealed_wood', [
            event.recipes.create.filling('kubejs:incomplete_harden_wood', [
                'kubejs:incomplete_harden_wood',
                Fluid('250x kubejs:creosote')
            ]),
            event.recipes.create.pressing('kubejs:incomplete_harden_wood', 'kubejs:incomplete_harden_wood'),
            event.recipes.vintageimprovements
                .polishing(['kubejs:incomplete_harden_wood'], 'kubejs:incomplete_harden_wood')
                .speedLimits(3)
                .processingTime(20)
        ])
        .transitionalItem('kubejs:incomplete_harden_wood')
        .loops(3)

    event.recipes.create
        .sequenced_assembly('tfmg:heavy_machinery_casing', 'tfmg:steel_casing', [
            event.recipes.create.deploying('kubejs:incomplete_heavy_machinery_casing', [
                'kubejs:incomplete_heavy_machinery_casing',
                sheet('steel')
            ]),
            event.recipes.create.filling('kubejs:incomplete_heavy_machinery_casing', [
                'kubejs:incomplete_heavy_machinery_casing',
                Fluid(molten('steel', 100))
            ]),
            event.recipes.create.pressing(
                'kubejs:incomplete_heavy_machinery_casing',
                'kubejs:incomplete_heavy_machinery_casing'
            ),
            event.recipes.create.deploying('kubejs:incomplete_heavy_machinery_casing', [
                'kubejs:incomplete_heavy_machinery_casing',
                'tfmg:screwdriver'
            ]),
            event.recipes.vintageimprovements
                .polishing(['kubejs:incomplete_heavy_machinery_casing'], 'kubejs:incomplete_heavy_machinery_casing')
                .speedLimits(3)
                .processingTime(20)
        ])
        .transitionalItem('kubejs:incomplete_heavy_machinery_casing')
        .loops(3)

    event.recipes.create
        .sequenced_assembly('tfmg:heavy_machinery_casing', 'tfmg:steel_casing', [
            event.recipes.create.filling('kubejs:incomplete_heavy_machinery_casing', [
                'kubejs:incomplete_heavy_machinery_casing',
                Fluid(molten('steel', 500))
            ]),
            event.recipes.vintageimprovements
                .hammering(['kubejs:incomplete_heavy_machinery_casing'], ['kubejs:incomplete_heavy_machinery_casing'])
                .hammerBlows(3),
            event.recipes.create.deploying('kubejs:incomplete_heavy_machinery_casing', [
                'kubejs:incomplete_heavy_machinery_casing',
                'tfmg:screwdriver'
            ]),
            event.recipes.vintageimprovements
                .polishing(['kubejs:incomplete_heavy_machinery_casing'], 'kubejs:incomplete_heavy_machinery_casing')
                .speedLimits(3)
                .processingTime(20)
        ])
        .transitionalItem('kubejs:incomplete_heavy_machinery_casing')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('kubejs:steel_drill_head', 'kubejs:industrial_iron_drill_head', [
            event.recipes.create.filling('kubejs:incomplete_steel_drill_head', [
                'kubejs:incomplete_steel_drill_head',
                Fluid(molten('steel', 100))
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_drill_head', [
                'kubejs:incomplete_steel_drill_head',
                sheet('steel')
            ]),
            event.recipes.vintageimprovements
                .hammering(['kubejs:incomplete_steel_drill_head'], ['kubejs:incomplete_steel_drill_head'])
                .hammerBlows(3),
            event.recipes.vintageimprovements
                .polishing(['kubejs:incomplete_steel_drill_head'], 'kubejs:incomplete_steel_drill_head')
                .speedLimits(3)
                .processingTime(60)
        ])
        .transitionalItem('kubejs:incomplete_steel_drill_head')
        .loops(3)

    event.recipes.create
        .sequenced_assembly('tfmg:blast_furnace_reinforcement', 'tfmg:fireproof_bricks', [
            event.recipes.create.deploying('kubejs:incomplete_blast_furnace_reinforcement', [
                'kubejs:incomplete_blast_furnace_reinforcement',
                sheet('steel')
            ]),
            event.recipes.create.filling('kubejs:incomplete_blast_furnace_reinforcement', [
                'kubejs:incomplete_blast_furnace_reinforcement',
                Fluid(molten('steel', 250))
            ]),
            event.recipes.vintageimprovements
                .hammering(
                    ['kubejs:incomplete_blast_furnace_reinforcement'],
                    ['kubejs:incomplete_blast_furnace_reinforcement']
                )
                .hammerBlows(3),
            event.recipes.vintageimprovements
                .polishing(
                    ['kubejs:incomplete_blast_furnace_reinforcement'],
                    'kubejs:incomplete_blast_furnace_reinforcement'
                )
                .speedLimits(3)
                .processingTime(60)
        ])
        .transitionalItem('kubejs:incomplete_blast_furnace_reinforcement')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('kubejs:steel_mechanism', sheet('steel'), [
            event.recipes.create.deploying('kubejs:incomplete_steel_mechanism', [
                'kubejs:incomplete_steel_mechanism',
                'tfmg:steel_cogwheel'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_mechanism', [
                'kubejs:incomplete_steel_mechanism',
                'tfmg:large_steel_cogwheel'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_mechanism', [
                'kubejs:incomplete_steel_mechanism',
                'kubejs:steel_bearing'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_mechanism', [
                'kubejs:incomplete_steel_mechanism',
                'tfmg:screw'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_mechanism', [
                'kubejs:incomplete_steel_mechanism',
                'tfmg:screwdriver'
            ])
        ])
        .transitionalItem('kubejs:incomplete_steel_mechanism')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('4x kubejs:steel_ring', sheet('steel'), [
            event.recipes.create.cutting('kubejs:incomplete_steel_ring', 'kubejs:incomplete_steel_ring'),
            event.recipes.vintageimprovements
                .curving(['kubejs:incomplete_steel_ring'], 'kubejs:incomplete_steel_ring')
                .itemAsHead('vintageimprovements:convex_curving_head'),
            event.recipes.vintageimprovements
                .polishing(['kubejs:incomplete_steel_ring'], 'kubejs:incomplete_steel_ring')
                .speedLimits(3)
                .processingTime(20)
        ])
        .transitionalItem('kubejs:incomplete_steel_ring')
        .loops(2)

    event.recipes.create
        .sequenced_assembly('kubejs:steel_bearing', sheet('steel'), [
            event.recipes.vintageimprovements
                .curving(['kubejs:incomplete_steel_bearing'], 'kubejs:incomplete_steel_bearing')
                .itemAsHead('vintageimprovements:convex_curving_head'),
            event.recipes.create.deploying('kubejs:incomplete_steel_bearing', [
                'kubejs:incomplete_steel_bearing',
                'kubejs:steel_ring'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_bearing', [
                'kubejs:incomplete_steel_bearing',
                nugget('steel')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_bearing', [
                'kubejs:incomplete_steel_bearing',
                nugget('steel')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_bearing', [
                'kubejs:incomplete_steel_bearing',
                nugget('steel')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_steel_bearing', [
                'kubejs:incomplete_steel_bearing',
                'tfmg:screwdriver'
            ])
        ])
        .transitionalItem('kubejs:incomplete_steel_bearing')
        .loops(2)

    event.recipes.create
        .sequenced_assembly('kubejs:industrial_pump', 'tfmg:steel_pipe', [
            event.recipes.create.deploying('kubejs:incomplete_industrial_pump', [
                'kubejs:incomplete_industrial_pump',
                'kubejs:steel_ring'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_industrial_pump', [
                'kubejs:incomplete_industrial_pump',
                Ingredient.of('#cwi:rubbers')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_industrial_pump', [
                'kubejs:incomplete_industrial_pump',
                'kubejs:steel_bearing'
            ]),
            event.recipes.create.filling('kubejs:incomplete_industrial_pump', [
                'kubejs:incomplete_industrial_pump',
                Fluid('100x kubejs:molten_sticky_resin')
            ])
        ])
        .transitionalItem('kubejs:incomplete_industrial_pump')
        .loops(2)
})

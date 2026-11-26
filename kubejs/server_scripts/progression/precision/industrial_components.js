// priority: 7993

ServerEvents.recipes(event => {
    event.recipes.create
        .sequenced_assembly(ingot('industrial_iron'), 'kubejs:heated_iron_ingot', [
            event.recipes.create.pressing(
                'kubejs:incomplete_industrial_iron_ingot',
                'kubejs:incomplete_industrial_iron_ingot'
            ),
            event.recipes.create.pressing(
                'kubejs:incomplete_industrial_iron_ingot',
                'kubejs:incomplete_industrial_iron_ingot'
            ),
            event.recipes.create.filling('kubejs:incomplete_industrial_iron_ingot', [
                'kubejs:incomplete_industrial_iron_ingot',
                Fluid('500x #cwi:water')
            ])
        ])
        .transitionalItem('kubejs:incomplete_industrial_iron_ingot')
        .loops(3)

    event.recipes.create
        .sequenced_assembly('kubejs:industrial_iron_blade', 'kubejs:heated_iron_ingot', [
            event.recipes.createaddition.rolling(
                'kubejs:incomplete_industrial_iron_blade',
                'kubejs:incomplete_industrial_iron_blade'
            ),
            event.recipes.create.cutting(
                'kubejs:incomplete_industrial_iron_blade',
                'kubejs:incomplete_industrial_iron_blade'
            ),
            event.recipes.create.pressing(
                'kubejs:incomplete_industrial_iron_blade',
                'kubejs:incomplete_industrial_iron_blade'
            ),
            event.recipes.create.filling('kubejs:incomplete_industrial_iron_blade', [
                'kubejs:incomplete_industrial_iron_blade',
                Fluid('500x #cwi:water')
            ]),
            event.recipes.vintageimprovements
                .polishing(['kubejs:incomplete_industrial_iron_blade'], 'kubejs:incomplete_industrial_iron_blade')
                .speedLimits(3)
                .processingTime(60)
        ])
        .transitionalItem('kubejs:incomplete_industrial_iron_blade')
        .loops(3)

    event.recipes.create
        .sequenced_assembly('kubejs:mechanical_arm_base', 'kubejs:precise_machine', [
            event.recipes.create.deploying('kubejs:incomplete_mechanical_arm_base', [
                'kubejs:incomplete_mechanical_arm_base',
                'kubejs:control_chip'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_mechanical_arm_base', [
                'kubejs:incomplete_mechanical_arm_base',
                'kubejs:integrated_electron_tube'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_mechanical_arm_base', [
                'kubejs:incomplete_mechanical_arm_base',
                'tfmg:screwdriver'
            ]),
            event.recipes.create.filling('kubejs:incomplete_mechanical_arm_base', [
                'kubejs:incomplete_mechanical_arm_base',
                Fluid('100x kubejs:molten_sticky_resin')
            ])
        ])
        .transitionalItem('kubejs:incomplete_mechanical_arm_base')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('kubejs:integrated_electron_tube', sheet('brass'), [
            event.recipes.create.deploying('kubejs:incomplete_integrated_electron_tube', [
                'kubejs:incomplete_integrated_electron_tube',
                'create:electron_tube'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_integrated_electron_tube', [
                'kubejs:incomplete_integrated_electron_tube',
                'create:electron_tube'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_integrated_electron_tube', [
                'kubejs:incomplete_integrated_electron_tube',
                'tfmg:screwdriver'
            ]),
            event.recipes.create.filling('kubejs:incomplete_integrated_electron_tube', [
                'kubejs:incomplete_integrated_electron_tube',
                Fluid('100x kubejs:molten_sticky_resin')
            ])
        ])
        .transitionalItem('kubejs:incomplete_integrated_electron_tube')
        .loops(2)

    event.recipes.create
        .sequenced_assembly('6x createdieselgenerators:distillation_controller', 'createaddition:straw', [
            event.recipes.create.deploying('kubejs:incomplete_distillation_controller', [
                'kubejs:incomplete_distillation_controller',
                'kubejs:integrated_electron_tube'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_distillation_controller', [
                'kubejs:incomplete_distillation_controller',
                'minecraft:clock'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_distillation_controller', [
                'kubejs:incomplete_distillation_controller',
                'tfmg:screwdriver'
            ]),
            event.recipes.create.filling('kubejs:incomplete_distillation_controller', [
                'kubejs:incomplete_distillation_controller',
                Fluid('100x kubejs:molten_sticky_resin')
            ])
        ])
        .transitionalItem('kubejs:incomplete_distillation_controller')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('createaddition:straw', 'tfmg:brass_pipe', [
            event.recipes.create.deploying('kubejs:incomplete_fluid_combustion_module', [
                'kubejs:incomplete_fluid_combustion_module',
                sheet('brass')
            ]),
            event.recipes.create.deploying('kubejs:incomplete_fluid_combustion_module', [
                'kubejs:incomplete_fluid_combustion_module',
                'kubejs:control_chip'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_fluid_combustion_module', [
                'kubejs:incomplete_fluid_combustion_module',
                'create:precision_mechanism'
            ]),
            event.recipes.create.deploying('kubejs:incomplete_fluid_combustion_module', [
                'kubejs:incomplete_fluid_combustion_module',
                'tfmg:screwdriver'
            ]),
            event.recipes.create.filling('kubejs:incomplete_fluid_combustion_module', [
                'kubejs:incomplete_fluid_combustion_module',
                Fluid('100x kubejs:molten_sticky_resin')
            ])
        ])
        .transitionalItem('kubejs:incomplete_fluid_combustion_module')
        .loops(1)
})

// priority: 8198

ServerEvents.recipes(event => {
// Cutting

    event.recipes.create.cutting(
        ['kubejs:galvanic_manual', 'kubejs:the_electrical_engineers_log'],
        'kubejs:second_package'
    )

// Smelting And Blasting

    event.smelting('kubejs:fireproof_brick_disk', 'kubejs:fireclay_disk')
    event.blasting('kubejs:fireproof_brick_disk', 'kubejs:fireclay_disk')

// Filling

    event.recipes.create.filling('tfmg:rusted_blast_furnace_reinforcement', [
        'tfmg:blast_furnace_reinforcement',
        Fluid('250x #cwi:water')
    ])

// Compacting

    event.recipes.create.compacting('kubejs:fireclay_disk', 'tfmg:fireclay_ball')
    event.recipes.create
        .compacting('kubejs:heated_industrial_iron_ingot', [
            'kubejs:heated_iron_ingot',
            '3x tfmg:coal_coke_dust',
            '2x kubejs:limestone_powder'
        ])
        .superheated()

// Mixing

    event.recipes.create.mixing('tfmg:cement', ['kubejs:limestone_powder', '3x minecraft:clay_ball'])
    event.recipes.create
        .mixing('4x tfmg:fireclay_ball', [
            powder('silicon'),
            'kubejs:magnesite_powder',
            '2x kubejs:bauxite_powder',
            '3x minecraft:clay_ball'
        ])
        .superheated()
    event.recipes.create
        .mixing('4x tfmg:fireclay_ball', [
            'kubejs:quartz_powder',
            'kubejs:magnesite_powder',
            '2x kubejs:bauxite_powder',
            '3x minecraft:clay_ball'
        ])
        .superheated()
    event.recipes.create
        .mixing(
            [powder('silicon', 3)],
            ['4x kubejs:quartz_powder', '1x tfmg:coal_coke_dust', '2x kubejs:limestone_powder']
        )
        .superheated()
})

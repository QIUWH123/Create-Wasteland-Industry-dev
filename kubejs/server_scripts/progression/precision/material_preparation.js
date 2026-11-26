// priority: 7997

ServerEvents.recipes(event => {
// Filling

    event.recipes.create.filling('create:rose_quartz', [Fluid('500x kubejs:redstone_acid'), 'minecraft:quartz'])
    event.recipes.create.filling('kubejs:control_chip', [
        Fluid('125x kubejs:redstone_acid'),
        'kubejs:unfinished_control_chip'
    ])

// Mixing

    event.recipes.create.mixing(Fluid('500x kubejs:redstone_acid'), [Fluid('500x #cwi:water'), '4x minecraft:redstone'])
    event.recipes.create
        .mixing('kubejs:heated_powdered_obsidian', [Fluid('500x minecraft:lava'), 'create:powdered_obsidian'])
        .superheated()
    event.recipes.create
        .mixing('3x createmetallurgy:refractory_mortar_ball', [
            Fluid('100x #cwi:water'),
            'minecraft:sand',
            'kubejs:limestone_powder',
            'minecraft:clay_ball'
        ])
        .heated()

// Compacting

    event.recipes.create.compacting('kubejs:clay_disk', 'minecraft:clay_ball')
    event.recipes.create.compacting('kubejs:heated_iron_ingot', ingot('iron')).superheated()
})

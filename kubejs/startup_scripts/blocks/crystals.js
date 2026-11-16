// priority: 8799

StartupEvents.registry('block', event => {
    const stageNames = ['small', 'medium', 'large', 'cluster']

    global.crystalFamilies.forEach(family => {
        event
            .create(family.budding, 'budding')
            .texture(`kubejs:block/${family.budding.split(':')[1]}`)
            .stages(family.stages)
            .growthChance(family.growthChance)
            .growthInWater(true)
            .mapColor(family.color)
            .tagBlock('minecraft:mineable/pickaxe')
            .tagBlock(family.toolTag)

        family.stages.forEach((id, index) => {
            event
                .create(id, 'crystal_cluster')
                .stage(stageNames[index])
                .texture(`kubejs:block/${family.stages[index].split(':')[1]}`)
                .mapColor(family.color)
                .tagBlock('minecraft:mineable/pickaxe')
        })

        if (family.block) {
            event
                .create(family.block)
                .texture(`kubejs:block/${family.block.split(':')[1]}`)
                .hardness(1.5)
                .resistance(1.5)
                .soundType('amethyst')
                .mapColor(family.color)
                .requiresTool(true)
                .tagBlock('minecraft:mineable/pickaxe')
                .tagBlock(family.toolTag)
        }
    })
})

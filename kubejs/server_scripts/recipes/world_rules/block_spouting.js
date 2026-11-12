// priority: 9096

// Block Spouting Settings

ServerEvents.recipes(event => {
    const hasFluid = id => Fluid.exists(id)

    event.recipes.cwi
        .block_spouting(['minecraft:mud'], 'minecraft:dirt', '1000x minecraft:water')
        .id('cwi:world/spouting/mud')
    event.recipes.cwi
        .block_spouting(['minecraft:obsidian'], 'minecraft:magma_block', '1000x minecraft:water')
        .id('cwi:world/spouting/obsidian')
    if (hasFluid('kubejs:nitrogen_fertilizer')) {
        for (const color of ['brown', 'red']) {
            event.recipes.cwi
                .block_spouting(
                    [`minecraft:${color}_mushroom_block`, 'minecraft:mushroom_stem'],
                    `minecraft:${color}_mushroom`,
                    '10x kubejs:nitrogen_fertilizer'
                )
                .id(`cwi:world/spouting/${color}_mushroom`)
        }
    }
})

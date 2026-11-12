// priority: 8695

// Shaft And Pipe Pile Loot

LootJS.modifiers(event => {
    event
        .addBlockModifier(`kubejs:small_pile_of_shafts`)
        .replaceLoot(`kubejs:small_pile_of_shafts`, 'create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')

    event
        .addBlockModifier(`kubejs:pile_of_shafts`)
        .replaceLoot(`kubejs:pile_of_shafts`, 'create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')

    event
        .addBlockModifier(`kubejs:large_pile_of_shafts`)
        .replaceLoot(`kubejs:large_pile_of_shafts`, 'create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')
        .addLoot('create:shaft')

    global.pipePileDefinitions.forEach(
        ([pipeId, texturePath, hardness, resistance, soundType, miningType, toolLevel, pipes]) => {
            event
                .addBlockModifier(`kubejs:small_pile_of_${pipeId}_pipes`)
                .replaceLoot(`kubejs:small_pile_of_${pipeId}_pipes`, pipes)
                .addLoot(pipes)
            event
                .addBlockModifier(`kubejs:pile_of_${pipeId}_pipes`)
                .replaceLoot(`kubejs:pile_of_${pipeId}_pipes`, pipes)
                .addLoot(pipes)
                .addLoot(pipes)
            event
                .addBlockModifier(`kubejs:large_pile_of_${pipeId}_pipes`)
                .replaceLoot(`kubejs:large_pile_of_${pipeId}_pipes`, pipes)
                .addLoot(pipes)
                .addLoot(pipes)
                .addLoot(pipes)
        }
    )
})

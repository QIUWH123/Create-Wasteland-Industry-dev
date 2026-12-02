// priority: 5000

ServerEvents.tags('block', event => {
    function shouldModify(blockId) {
        return blockId.startsWith('minecraft:')
    }

// Apply The Stone Family Mining Requirements To Existing Blocks

    Object.values(global.stoneTypes).forEach(stone => {
        const { block: rawId, cobblestone: cobId, gravel: gravId } = stone.items
        const rawTier = stone.miningTier
        const cobTier = rawTier
        const gravTier = global.stoneGravelMiningTiers[rawTier]

        if (shouldModify(rawId)) {
            global.allTiers.forEach(tier => event.remove(tier, rawId))
            event.add(`minecraft:needs_${rawTier}_tool`, rawId)
            event.add('minecraft:mineable/pickaxe', rawId)
        }

        if (shouldModify(cobId)) {
            global.allTiers.forEach(tier => event.remove(tier, cobId))
            event.add(`minecraft:needs_${cobTier}_tool`, cobId)
            event.add('minecraft:mineable/pickaxe', cobId)
        }

        if (shouldModify(gravId)) {
            global.allTiers.forEach(tier => event.remove(tier, gravId))
            event.add('minecraft:mineable/shovel', gravId)
            if (gravTier) {
                event.add(`minecraft:needs_${gravTier}_tool`, gravId)
            }
        }
    })
})

ServerEvents.tags('block', event => {
    Object.values(global.compoundOreTypes).forEach(ore => {
        const oreId = `${ore.mod}:${ore.realId}`
        global.allTiers.forEach(tier => event.remove(tier, oreId))
        event.add(`minecraft:needs_${ore.requiredTool}_tool`, oreId)
        event.add('minecraft:mineable/pickaxe', oreId)
    })
})

ServerEvents.tags('block', event => {
// Replace Native Storage Tiers And Direct Exclusions Such As Electrum's

    const toolTiers = ['wooden', 'gold', 'stone', 'iron', 'diamond', 'netherite']
    global.existingStorageMaterials.forEach(material => {
        const id = block(material.id)
        const stats = global.materialStats.storageBlock(material.stiffness)
        global.allTiers.forEach(tag => event.remove(tag, id))
        event.remove('neoforge:needs_netherite_tool', id)
        toolTiers.forEach(tier => event.remove(`minecraft:incorrect_for_${tier}_tool`, id))

        if (stats.miningTier !== 'wooden') event.add(`minecraft:needs_${stats.miningTier}_tool`, id)
        event.add('minecraft:mineable/pickaxe', id)
    })
})

ServerEvents.tags('item', event => {
    Object.values(global.materialTypes).forEach(material => {
        const items = material.items
        if (items.ingot) event.add('cwi:ingots', items.ingot)
        if (items.sheet) event.add('cwi:sheets', items.sheet)
        if (items.nugget) event.add('cwi:nuggets', items.nugget)
        if (items.powder) event.add('cwi:powders', items.powder)
        if (items.wire) event.add('cwi:wires', items.wire)
        if (items.rod) event.add('cwi:rods', items.rod)
        if (items.block) event.add('cwi:blocks', items.block)
    })

    global.retiredCreateAdditionParts.forEach(part => {
        const replacement = global.materialTypes[part.material].items[part.form]
        const tag = `c:${part.form}s`
        event.remove(`${tag}/${part.material}`, part.id)
        event.remove(`${tag}/all_metal`, part.id)
        event.add(`${tag}/${part.material}`, replacement)
        event.add(`${tag}/all_metal`, replacement)
    })
})

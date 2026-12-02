// priority: 8500

// Netherite Retains Its Native Blast Protection

global.existingStorageMaterials = Object.values(global.materialTypes).filter(material => {
    const id = material.items.block
    return id && !id.startsWith('kubejs:') && material.id !== 'netherite'
})

StartupEvents.registry('block', event => {
    function registerStorage(id, stiffness, sound, tool) {
        const stats = global.materialStats.storageBlock(stiffness)
        const path = id.split(':')[1]
        const builder = event
            .create(id)
            .texture(`kubejs:block/storage_blocks/${path}`)
            .soundType(sound)
            .hardness(stats.hardness)
            .resistance(stats.resistance)
            .mapColor('#FF5500')
            .tagBlock(`minecraft:mineable/${tool}`)

        if (tool === 'pickaxe') {
            builder.requiresTool(true)
            if (stats.miningTier !== 'wooden') builder.tagBlock(`minecraft:needs_${stats.miningTier}_tool`)
        }
    }

    function registerMaterial(materialId, sound) {
        registerStorage(block(materialId), global.materialTypes[materialId].stiffness, sound, 'pickaxe')
    }

    const packed = global.packedMaterialStiffness
    registerMaterial('polyethylene', 'stone')
    registerMaterial('polypropylene', 'stone')
    registerMaterial('polyvinyl_chloride', 'stone')
    registerStorage('kubejs:carbon_fiber_block', packed.carbonFiber, 'stone', 'axe')
    registerStorage('kubejs:rubber_block', packed.rubber, 'wool', 'axe')
    registerStorage('kubejs:industrial_rubber_block', packed.industrialRubber, 'wool', 'axe')
    registerMaterial('rusted_iron', 'metal')
    registerMaterial('bronze', 'metal')
    registerMaterial('magnesium', 'metal')
    registerStorage('kubejs:charcoal_block', packed.charcoal, 'stone', 'pickaxe')
    registerMaterial('tin', 'metal')
    registerMaterial('silver', 'metal')
    registerMaterial('vanadium', 'metal')
    registerMaterial('stainless_steel', 'metal')
    registerMaterial('molybdenum', 'metal')
    registerMaterial('titanium', 'metal')
    registerMaterial('platinum', 'metal')
    registerMaterial('chromium', 'metal')
    registerMaterial('cobalt', 'metal')
    registerStorage('kubejs:raw_tin_block', packed.rawOre, 'stone', 'pickaxe')
    registerStorage('kubejs:raw_silver_block', packed.rawOre, 'stone', 'pickaxe')
})

BlockEvents.modification(event => {
    global.existingStorageMaterials.forEach(material => {
        const stats = global.materialStats.storageBlock(material.stiffness)
        event.modify(block(material.id), properties => {
            properties.setDestroySpeed(stats.hardness)
            properties.setExplosionResistance(stats.resistance)
            properties.setRequiresTool(true)
        })
    })
})

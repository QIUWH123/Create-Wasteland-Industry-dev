// priority: 6900

ServerEvents.recipes(event => {
    event.recipes.createaddition
        .charging(rod('electrum'), rod('gold'), 18000, 360)
        .id('createaddition:charging/electrify_gold_rod')

    event.recipes.createaddition
        .charging(wire('electrum'), wire('gold'), 18000, 360)
        .id('createaddition:charging/electrify_gold_wire')

// Material Data And Mold Setup

    const materials = Object.values(global.materialTypes)
    const materialStats = global.materialStats
    const metalsWithThermalProperties = ['brass', 'bronze', 'stainless_steel', 'copper', 'steel']
    const moldTypes = ['terracotta', 'fireproof_brick']
    const shapes = ['sheet', 'rod', 'nugget', 'ingot']

// Auto Generated Casting Melting And Bulk Melting For Metals Alloys Metalloids And Polymers

    materials.forEach(mat => {
        if (!['metal', 'alloy', 'metalloid', 'polymer'].includes(mat.type)) return
        if (!mat.fluid) return

        const useThermalProperties = metalsWithThermalProperties.includes(mat.id)
        const castingTime = shape => useThermalProperties
            ? materialStats.castingTime(mat, shape)
            : materialStats.formTime(mat.mp / 5, shape)

        moldTypes.forEach(moldPrefix => {
            if (moldPrefix === 'terracotta' && mat.mp >= 1200) return
            shapes.forEach(shape => {
                const moldItem = `kubejs:${moldPrefix}_${shape}_mold`
                const outputItem = mat.items[shape]
                if (!outputItem) return
                const amount = shape === 'sheet' || shape === 'ingot' ? 90 : shape === 'rod' ? 45 : 10
                event.recipes.createmetallurgy
                    .casting_in_table(outputItem, [moldItem, `${amount}x ${mat.fluid}`])
                    .processingTime(castingTime(shape))
            })
        })

        if (mat.items.block) {
            event.recipes.createmetallurgy
                .casting_in_basin(mat.items.block, [`810x ${mat.fluid}`])
                .processingTime(castingTime('block'))
        }

        if (mat.mp > 2400) return

        const heat = mat.mp >= 1200 ? 'superheated' : 'heated'
        const bulkMin = heat === 'superheated' ? 9 : 4
        const bulkMax = 50
        const itemTypes = ['sheet', 'wire', 'spring', 'rod', 'powder', 'nugget', 'ingot', 'block']
        itemTypes.forEach(type => {
            const itemId = mat.items[type]
            if (!itemId) return
            const amount =
                type === 'block'
                    ? 810
                    : type === 'wire' || type === 'rod' || type === 'spring'
                        ? 45
                        : type === 'nugget'
                        ? 10
                        : 90
            const duration = useThermalProperties
                ? materialStats.meltingTime(mat, type)
                : materialStats.formTime(mat.mp / 5, type)
            const meltingRecipe = event.recipes.createmetallurgy
                .melting(Fluid(`${amount}x ${mat.fluid}`), itemId)
                .processingTime(duration)

            if (heat === 'superheated') meltingRecipe.superheated()
            else meltingRecipe.heated()

            event.recipes.createmetallurgy
                .bulk_melting(`${amount}x ${mat.fluid}`, itemId)
                .processingTime(duration)
                .minHeatRequirement(bulkMin)
                .maxHeatRequirement(bulkMax)
        })
    })

// Auto Generated Pressing Milling And Rolling

    materials.forEach(mat => {
        if (!['metal', 'alloy', 'metalloid', 'polymer'].includes(mat.type)) return
        if (!mat.items) return

        const items = mat.items

        if (items.ingot && items.sheet && mat.stiffness < 400) event.recipes.create.pressing(items.sheet, items.ingot)
        if (items.ingot && items.powder && mat.stiffness < 400) event.recipes.create.milling(items.powder, items.ingot)
        if (items.sheet && items.powder && mat.stiffness < 400) event.recipes.create.milling(items.powder, items.sheet)
        if (items.powder && items.ingot && mat.mp < 1200) event.blasting(items.ingot, items.powder)
        if (items.powder && items.ingot && mat.mp < 800) event.smelting(items.ingot, items.powder)
        if (items.ingot && items.rod && mat.stiffness < 400)
            event.recipes.createaddition.rolling('2x ' + items.rod, items.ingot)
        if (items.sheet && items.wire && mat.stiffness < 400)
            event.recipes.createaddition.rolling('2x ' + items.wire, items.sheet)
        if (items.wire && items.spring && mat.stiffness < 400)
            event.recipes.vintageimprovements
                .coiling(items.spring, items.wire)
                .springColor('000000')
                .processingTime(80)
        if (items.rod && items.spring && mat.stiffness < 300)
            event.recipes.vintageimprovements
                .coiling(items.spring, items.rod)
                .springColor('000000')
                .processingTime(120)
        if (items.ingot && items.rod && mat.stiffness < 100)
            event.recipes.createdieselgenerators.wire_cutting('2x ' + items.rod, items.ingot)
        if (items.sheet && items.wire && mat.stiffness < 100)
            event.recipes.createdieselgenerators.wire_cutting('2x ' + items.wire, items.sheet)
        if (
            items.ingot &&
            items.block &&
            (items.ingot.startsWith('kubejs:') ||
                items.block.startsWith('kubejs:') ||
                items.ingot.startsWith('vintageimprovements:') ||
                items.block.startsWith('vintageimprovements:'))
        )
            addStoragePair(event, items.block, items.ingot, 9)
        if (
            items.ingot &&
            items.nugget &&
            (items.ingot.startsWith('kubejs:') ||
                items.nugget.startsWith('kubejs:') ||
                items.ingot.startsWith('vintageimprovements:') ||
                items.nugget.startsWith('vintageimprovements:'))
        )
            addStoragePair(event, items.ingot, items.nugget, 9)
    })
})

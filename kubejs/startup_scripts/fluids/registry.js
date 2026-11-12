// priority: 8398

// Unified Fluid Registration

StartupEvents.registry('fluid', function (event) {
// Molten Metals
    global.moltenMetals.forEach(function (entry) {
        registerFluids(event, entry[0], entry[1], 'molten')
    })

// Special Fluids
    global.specialFluids.forEach(function (entry) {
        const still = entry[3][0]
        const flowing = entry[3][1]
        const textureJson = {
            layer0: entry[4].container,
            layer1: entry[4].overlay
        }
        registerFluids(event, entry[0], null, 'special', {
            still: still,
            flowing: flowing,
            textureJson: textureJson,
            tags: entry[4].tags || []
        })
    })

// Thick Fluids
    global.thickFluids.forEach(function (entry) {
        registerFluids(event, entry[0], entry[1], 'thick')
    })

// Thin Fluids
    global.thinFluids.forEach(function (entry) {
        registerFluids(event, entry[0], entry[1], 'thin')
    })

// Normal Fluids
    global.normalFluids.forEach(function (entry) {
        registerFluids(event, entry[0], entry[1], 'normal')
    })

// Chemical Fluids
    global.chemicalFluids.forEach(function (entry) {
        registerFluids(event, entry[0], entry[1], 'chemical')
    })

// Gases
    global.gases.forEach(function (entry) {
        registerFluids(event, entry[0], entry[1], 'gas')
    })
})

// Block Light Emission Modification

BlockEvents.modification(event => {
    global.moltenMetals.forEach(([id, _]) => {
        event.modify(`kubejs:${id}`, block => {
            block.setLightEmission(12)
        })
    })
    event.modify('kubejs:liquid_silicon', block => {
        block.setLightEmission(12)
    })
})

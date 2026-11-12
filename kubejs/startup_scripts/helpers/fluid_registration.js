// priority: 8400

// Fluid Registration Functions

function registerMoltenMetal(event, name, color) {
    event
        .create(name)
        .stillTexture('kubejs:fluid/metal_still')
        .flowingTexture('kubejs:fluid/metal_flow')
        .tint(color)
        .tag('cwi:moltens')
        .bucketItem.textures({
            layer0: 'kubejs:item/fireproof_bucket',
            layer1: 'kubejs:item/fluids/moltens'
        })
        .tag('cwi:containers')
        .tag('cwi:moltens')
}

function registerHeavyFluid(event, name, color) {
    event
        .create(name)
        .stillTexture('kubejs:fluid/heavy_still')
        .flowingTexture('kubejs:fluid/heavy_flow')
        .tint(color)
        .tag('cwi:heavy_fluids')
        .bucketItem.textures({
            layer0: 'kubejs:item/fluid_container',
            layer1: 'kubejs:item/fluids/fluids'
        })
        .tag('cwi:containers')
        .tag('cwi:heavy_fluids')
}

function registerChemicalFluid(event, name, color) {
    event
        .create(name)
        .stillTexture('kubejs:fluid/chemical_still')
        .flowingTexture('kubejs:fluid/chemical_flow')
        .tint(color)
        .tag('cwi:chemical_fluids')
        .bucketItem.textures({
            layer0: 'kubejs:item/fluid_container',
            layer1: 'kubejs:item/fluids/fluids'
        })
        .tag('cwi:containers')
        .tag('cwi:chemical_fluids')
}

function registerNormalFluid(event, name, color) {
    event
        .create(name)
        .stillTexture('kubejs:fluid/normal_still')
        .flowingTexture('kubejs:fluid/normal_flow')
        .tint(color)
        .tag('cwi:normal_fluids')
        .bucketItem.textures({
            layer0: 'kubejs:item/fluid_container',
            layer1: 'kubejs:item/fluids/fluids'
        })
        .tag('cwi:containers')
        .tag('cwi:normal_fluids')
}

function registerThickFluid(event, name, color) {
    event
        .create(name, 'kubejs:thick')
        .tint(color)
        .tag('cwi:thick_fluids')
        .bucketItem.textures({
            layer0: 'kubejs:item/fluid_container',
            layer1: 'kubejs:item/fluids/fluids'
        })
        .tag('cwi:containers')
        .tag('cwi:thick_fluids')
}

function registerThinFluid(event, name, color) {
    event
        .create(name, 'kubejs:thin')
        .tint(color)
        .tag('cwi:thin_fluids')
        .bucketItem.textures({
            layer0: 'kubejs:item/fluid_container',
            layer1: 'kubejs:item/fluids/fluids'
        })
        .tag('cwi:containers')
        .tag('cwi:thin_fluids')
}

function registerSpecialFluid(event, name, overrides) {
    const fluid = event
        .create(name)
        .stillTexture(overrides.still)
        .flowingTexture(overrides.flowing)
        .tag('cwi:special_fluids')

    if (overrides.tags) {
        overrides.tags.forEach(tag => fluid.tag(tag))
    }

    fluid.bucketItem
        .textures(
            overrides.textureJson || {
                layer0: 'kubejs:item/fluid_container',
                layer1: 'kubejs:item/fluids/fluids'
            }
        )
        .tag('cwi:containers')
        .tag('cwi:special_fluids')
}

function registerGas(event, name, color) {
    event
        .create(name)
        .tint(color)
        .stillTexture('kubejs:fluid/gas_texture')
        .flowingTexture('kubejs:fluid/gas_texture')
        .type(type => type.density(-1000).viscosity(100).canSwim(false).canDrown(false))
        .gas(gas => configureCwiGas(gas, name))
        .tag('cwi:gasses')
        .tag('tfmg:gas')
        .bucketItem.textures({
            layer0: 'kubejs:item/gas_container',
            layer1: 'kubejs:item/fluids/fluids'
        })
        .tag('cwi:containers')
        .tag('cwi:gasses')
}

// Unified Fluid Registration Entry

function registerFluids(event, name, color, type, overrides) {
    if (type === 'thick') registerThickFluid(event, name, color)
    if (type === 'thin') registerThinFluid(event, name, color)
    if (type === 'chemical') registerChemicalFluid(event, name, color)
    if (type === 'molten') registerMoltenMetal(event, name, color)
    if (type === 'heavy') registerHeavyFluid(event, name, color)
    if (type === 'normal') registerNormalFluid(event, name, color)
    if (type === 'special') registerSpecialFluid(event, name, overrides)
    if (type === 'gas') registerGas(event, name, color)
}

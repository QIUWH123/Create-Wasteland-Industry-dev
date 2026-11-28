FluidEvents.modification(event => {
    const materials = global.materialTypes

// Contact Hazards Apply Only To The Selected Molten Fluids
    const molten = [
        materials.aluminum?.fluid,
        materials.vanadium?.fluid,
        materials.tin?.fluid,
        materials.silver?.fluid,
        materials.andesite_alloy?.fluid,
        materials.zinc?.fluid,
        materials.gold?.fluid,
        materials.iron?.fluid,
        'kubejs:molten_pig_iron',
        'kubejs:molten_undeoxidized_steel',
        materials.cast_iron?.fluid,
        materials.copper?.fluid,
        materials.brass?.fluid,
        materials.lead?.fluid,
        materials.cobalt?.fluid,
        materials.nickel?.fluid,
        materials.constantan?.fluid,
        materials.bronze?.fluid,
        materials.electrum?.fluid,
        'kubejs:molten_slag',
        materials.silicon?.fluid,
        'kubejs:molten_glass'
    ]
    molten.filter(id => id && Fluid.exists(id)).forEach(id => {
        event.modify(id, fluid => fluid.hazard('cwi:molten'))
    })

    const acids = [
        ['kubejs:redstone_acid', 3],
        ['kubejs:concentrated_sulfuric_acid', 5],
        ['kubejs:nitric_acid', 4],
        ['kubejs:muriatic_acid', 4.5],
        ['kubejs:acetic_acid', 2],
        ['kubejs:propionic_acid', 1],
        ['kubejs:lactic_acid', 2],
        ['kubejs:wood_vinegar', 0.5],
        ['kubejs:humic_acid_slurry', 0.5],
        ['kubejs:sulfuric_acid', 4]
    ]
    acids.filter(([id]) => Fluid.exists(id)).forEach(([id, damage]) => {
        event.modify(id, fluid => fluid.hazard('cwi:acid', damage))
    })
})

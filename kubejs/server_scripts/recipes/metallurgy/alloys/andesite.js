// priority: 9688

ServerEvents.recipes(event => {
// Special Melting And Casting
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('andesite_alloy', 300)), [
            'kubejs:andesite_powder',
            'kubejs:andesite_powder',
            'kubejs:andesite_powder',
            'kubejs:andesite_powder',
            'kubejs:clay_powder',
            'kubejs:clay_powder',
            'kubejs:clay_powder',
            'kubejs:clay_powder'
        ])
        .processingTime(360)
        .superheated()

    event.recipes.createmetallurgy
        .alloying(Fluid(molten('andesite_alloy', 300)), [
            'kubejs:andesite_powder',
            'kubejs:andesite_powder',
            'kubejs:andesite_powder',
            'kubejs:andesite_powder',
            'minecraft:clay_ball',
            'minecraft:clay_ball',
            'minecraft:clay_ball',
            'minecraft:clay_ball'
        ])
        .processingTime(360)
        .superheated()

    event.recipes.createmetallurgy
        .alloying(Fluid(molten('andesite_alloy', 350)), [
            'kubejs:andesite_gravel',
            'kubejs:clay_powder',
            'kubejs:clay_powder',
            'kubejs:clay_powder',
            'kubejs:clay_powder'
        ])
        .processingTime(360)
        .superheated()

    event.recipes.createmetallurgy
        .alloying(Fluid(molten('andesite_alloy', 350)), [
            'kubejs:andesite_gravel',
            'minecraft:clay_ball',
            'minecraft:clay_ball',
            'minecraft:clay_ball',
            'minecraft:clay_ball'
        ])
        .processingTime(360)
        .superheated()

    event.recipes.createmetallurgy
        .alloying(Fluid(molten('andesite_alloy', 400)), [
            'kubejs:cobbled_andesite',
            'kubejs:clay_powder',
            'kubejs:clay_powder',
            'kubejs:clay_powder',
            'kubejs:clay_powder'
        ])
        .processingTime(360)
        .superheated()

    event.recipes.createmetallurgy
        .alloying(Fluid(molten('andesite_alloy', 400)), [
            'kubejs:cobbled_andesite',
            'minecraft:clay_ball',
            'minecraft:clay_ball',
            'minecraft:clay_ball',
            'minecraft:clay_ball'
        ])
        .processingTime(360)
        .superheated()

    event.recipes.createmetallurgy
        .alloying(Fluid(molten('andesite_alloy', 400)), [
            'minecraft:andesite',
            'kubejs:clay_powder',
            'kubejs:clay_powder',
            'kubejs:clay_powder',
            'kubejs:clay_powder'
        ])
        .processingTime(360)
        .superheated()

    event.recipes.createmetallurgy
        .alloying(Fluid(molten('andesite_alloy', 400)), [
            'minecraft:andesite',
            'minecraft:clay_ball',
            'minecraft:clay_ball',
            'minecraft:clay_ball',
            'minecraft:clay_ball'
        ])
        .processingTime(360)
        .superheated()
})

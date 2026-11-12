// priority: 7283

ServerEvents.recipes(event => {
    event.recipes.create.milling(
        ['2x minecraft:string', CreateItem.of(Item.of('minecraft:string'), 0.25)],
        'minersdelight:gossypium'
    )
    event.recipes.create.milling(
        ['minecraft:string', CreateItem.of(Item.of('minecraft:string'), 0.5)],
        'rusticdelight:cotton_boll'
    )
    event.recipes.create.milling(
        ['create:wheat_flour', CreateItem.of(Item.of('create:wheat_flour'), 0.5)],
        'ratatouille:wheat_kernels'
    )
    event.recipes.create.milling(
        ['2x createaddition:biomass', CreateItem.of(Item.of('createaddition:biomass'), 0.25)],
        'ratatouille:compost_residue'
    )
})

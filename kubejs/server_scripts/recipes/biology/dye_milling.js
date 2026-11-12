// priority: 7285

ServerEvents.recipes(event => {
// Milling

    event.recipes.create.milling(
        ['3x minecraft:lime_dye', CreateItem.of(Item.of('minecraft:light_gray_dye'), 0.1)],
        'createaddition:biomass_pellet'
    )
    event.recipes.create.milling(
        ['3x minecraft:green_dye', CreateItem.of(Item.of('minecraft:brown_dye'), 0.1)],
        'ratatouille:compost_mass'
    )
    event.recipes.create.milling(
        ['2x minecraft:white_dye', CreateItem.of(Item.of('minecraft:light_gray_dye'), 0.1)],
        'kubejs:bone_powder'
    )
})

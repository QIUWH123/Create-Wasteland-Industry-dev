// priority: 9687

ServerEvents.recipes(event => {
    event.recipes.createmetallurgy
        .casting_in_basin('minecraft:slime_block', ['1000x kubejs:molten_slime'])
        .processingTime(45)
    event.recipes.createmetallurgy
        .casting_in_basin('tfmg:slag_block', ['1000x kubejs:molten_slag'])
        .processingTime(1480)
})

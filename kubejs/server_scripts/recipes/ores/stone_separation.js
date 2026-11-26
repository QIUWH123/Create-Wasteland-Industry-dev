// priority: 7276

ServerEvents.recipes(event => {
// Centrifugation

    event.recipes.vintageimprovements
        .centrifugation(
            ['kubejs:stone_powder', 'kubejs:clay_powder'],
            ['kubejs:claystone_powder', 'kubejs:claystone_powder']
        )
        .processingTime(80)
    event.recipes.vintageimprovements
        .centrifugation(
            ['kubejs:quartz_powder', 'kubejs:stone_powder'],
            ['kubejs:diorite_powder', 'kubejs:diorite_powder']
        )
        .processingTime(80)
    event.recipes.vintageimprovements
        .centrifugation(
            ['kubejs:diorite_powder', 'kubejs:stone_powder'],
            ['kubejs:andesite_powder', 'kubejs:andesite_powder']
        )
        .processingTime(80)
    event.recipes.vintageimprovements
        .centrifugation(['kubejs:clay_powder', Fluid('50x minecraft:water')], ['minecraft:clay_ball'])
        .processingTime(300)
})

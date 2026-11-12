// priority: 7295

ServerEvents.recipes(event => {
// Cooking

    event.recipes.minecraft.campfire_cooking('kubejs:cooked_spider_meat', 'kubejs:spider_meat')
    event.recipes.minecraft.smoking('kubejs:cooked_spider_meat', 'kubejs:spider_meat')
    event.recipes.minecraft.smelting('kubejs:cooked_spider_meat', 'kubejs:spider_meat')
})

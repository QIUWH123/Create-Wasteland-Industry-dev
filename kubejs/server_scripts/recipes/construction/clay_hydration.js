// priority: 7288

ServerEvents.recipes(event => {
    event.recipes.create.mixing('minecraft:clay_ball', ['kubejs:clay_powder', Fluid('50x minecraft:water')])
})

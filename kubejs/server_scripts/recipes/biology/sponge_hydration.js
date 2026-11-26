// priority: 7296

ServerEvents.recipes(event => {
// Filling

    event.recipes.create.filling('minecraft:wet_sponge', [Fluid('1000x minecraft:water'), 'minecraft:sponge'])
})

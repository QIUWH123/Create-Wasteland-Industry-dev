// priority: 7300

ServerEvents.recipes(event => {
    const hasBiomancy = Platform.isLoaded('biomancy')

// Output Replacement

    event.replaceOutput({ output: 'minecraft:bone_meal' }, 'minecraft:bone_meal', 'kubejs:bone_powder')
})

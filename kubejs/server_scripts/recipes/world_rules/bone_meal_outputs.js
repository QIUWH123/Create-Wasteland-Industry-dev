// priority: 7300

ServerEvents.recipes(event => {
// Output Replacement

    event.replaceOutput({ output: 'minecraft:bone_meal' }, 'minecraft:bone_meal', 'kubejs:bone_powder')
})

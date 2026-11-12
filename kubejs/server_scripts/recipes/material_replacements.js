// priority: 4800

// RecipeInputReplacements
ServerEvents.recipes(event => {
    event.replaceInput(
        { input: 'create_connected:control_chip' },
        'create_connected:control_chip',
        'kubejs:control_chip'
    )
    event.replaceInput(
        { input: 'createdeco:industrial_iron_ingot' },
        'createdeco:industrial_iron_ingot',
        ingot('industrial_iron')
    )
    event.replaceInput(
        { input: 'createdeco:industrial_iron_sheet' },
        'createdeco:industrial_iron_sheet',
        sheet('industrial_iron')
    )
    event.replaceInput(
        { input: 'createdeco:industrial_iron_nugget' },
        'createdeco:industrial_iron_nugget',
        nugget('industrial_iron')
    )
    event.replaceInput({ input: 'createdeco:andesite_sheet' }, 'createdeco:andesite_sheet', sheet('andesite_alloy'))
    event.replaceInput({ input: 'createdeco:zinc_sheet' }, 'createdeco:zinc_sheet', sheet('zinc'))
    event.replaceInput({ input: 'minecraft:string' }, 'minecraft:string', '#cwi:string')
    event.replaceInput({ input: 'minecraft:leather' }, 'minecraft:leather', '#cwi:leathers')
    event.replaceInput({ input: 'minecraft:feather' }, 'minecraft:feather', '#cwi:feathers')
})

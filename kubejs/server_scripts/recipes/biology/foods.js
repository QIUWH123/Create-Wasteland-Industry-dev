// priority: 7400

ServerEvents.recipes(event => {
    event.recipes.create
        .mixing(Fluid('500x create:tea'), [
            Ingredient.of('#minecraft:leaves'),
            Fluid('100x minecraft:milk'),
            Fluid('400x kubejs:distilled_water')
        ])
        .heated()

    global.apples.forEach(([material]) => {
        const appleItem = `kubejs:${material}_apple`
        const chargedAppleItem = `kubejs:charged_${material}_apple`
        const enchantedAppleItem = `kubejs:enchanted_${material}_apple`
        const ingot = getMaterial(material, 'ingot')
        const sheet = getMaterial(material, 'sheet')
        const fluid = getMaterial(material, 'fluid')
        if (!ingot || !sheet || !fluid) return

        event.shaped(appleItem, ['AAA', 'ABA', 'AAA'], {
            A: ingot,
            B: 'minecraft:apple'
        })

        event.shaped(appleItem, ['AAA', 'ABA', 'AAA'], {
            A: sheet,
            B: 'minecraft:apple'
        })

        event.recipes.createaddition.charging(chargedAppleItem, appleItem, 10000, 100)

        addFermentingRecipes(
            event,
            ['250x kubejs:redstone_acid', '2x kubejs:lapis_powder', '3x kubejs:amethyst_powder', chargedAppleItem],
            [enchantedAppleItem],
            2400,
            'superheated',
            ['basin', 'bulk']
        )

        event.recipes.createmetallurgy
            .casting_in_table(appleItem, ['minecraft:apple', `720x ${fluid}`])
            .processingTime(200)
            .moldConsumed()
        event.recipes.createmetallurgy
            .casting_in_basin(appleItem, ['minecraft:apple', `720x ${fluid}`])
            .processingTime(200)
            .moldConsumed()
    })
})

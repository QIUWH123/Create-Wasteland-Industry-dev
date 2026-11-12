// priority: 7284

ServerEvents.recipes(event => {
    const hasBiomancy = Platform.isLoaded('biomancy')

    event.recipes.create.milling(
        [
            '2x kubejs:ash',
            CreateItem.of(Item.of('kubejs:ash'), 0.75),
            CreateItem.of(Item.of('minersdelight:silverfish_eggs'), 0.03)
        ],
        'kubejs:depleted_dirt'
    )
    event.recipes.create.milling('kubejs:powdered_fermento_mycetes', 'kubejs:dry_fermento_mycetes')
    event.recipes.create.milling('kubejs:powdered_carbofusor_spirillum', 'kubejs:dry_carbofusor_spirillum')
    event.recipes.create.milling('kubejs:powdered_putrelys_sporogenes', 'kubejs:dry_putrelys_sporogenes')
    if (hasBiomancy) event.recipes.create.milling('kubejs:bone_powder', 'biomancy:bone_fragments')
})

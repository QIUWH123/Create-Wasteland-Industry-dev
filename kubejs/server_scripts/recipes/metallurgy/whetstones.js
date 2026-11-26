// priority: 7275

ServerEvents.recipes(event => {
// Sequenced Assembly

    event.recipes.create
        .sequenced_assembly('kubejs:whetstone', 'minecraft:tuff', [
            event.recipes.vintageimprovements
                .polishing(['kubejs:incomplete_whetstone'], 'kubejs:incomplete_whetstone')
                .speedLimits(2)
                .processingTime(60),
            event.recipes.create.pressing('kubejs:incomplete_whetstone', 'kubejs:incomplete_whetstone'),
            event.recipes.create.pressing('kubejs:incomplete_whetstone', 'kubejs:incomplete_whetstone')
        ])
        .transitionalItem('kubejs:incomplete_whetstone')
        .loops(3)

    event.recipes.create
        .sequenced_assembly('kubejs:lapped_quartzite_base', 'kubejs:cobbled_quartzite', [
            event.recipes.create.pressing('kubejs:incomplete_quartzite_base', 'kubejs:incomplete_quartzite_base'),
            event.recipes.create.cutting('kubejs:incomplete_quartzite_base', 'kubejs:incomplete_quartzite_base')
        ])
        .transitionalItem('kubejs:incomplete_quartzite_base')
        .loops(1)

    event.recipes.create
        .sequenced_assembly('kubejs:fine_whetstone', 'kubejs:carbon-sealed_quartzite_base', [
            event.recipes.create.pressing('kubejs:incomplete_fine_whetstone', 'kubejs:incomplete_fine_whetstone'),
            event.recipes.create.filling('kubejs:incomplete_fine_whetstone', [
                'kubejs:incomplete_fine_whetstone',
                Fluid('100x #cwi:water')
            ]),
            event.recipes.create.filling('kubejs:incomplete_fine_whetstone', [
                'kubejs:incomplete_fine_whetstone',
                Fluid('100x #cwi:water')
            ]),
            event.recipes.vintageimprovements
                .polishing(['kubejs:incomplete_fine_whetstone'], 'kubejs:incomplete_fine_whetstone')
                .speedLimits(2)
                .processingTime(60)
        ])
        .transitionalItem('kubejs:incomplete_fine_whetstone')
        .loops(3)
})

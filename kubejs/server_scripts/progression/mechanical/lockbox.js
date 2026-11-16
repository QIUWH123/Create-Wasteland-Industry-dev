// priority: 8093

ServerEvents.recipes(event => {
// Sequenced Assembly

    event.recipes.create
        .sequenced_assembly(
            [Item('kubejs:lockbox').withWeight(0.5), Item('kubejs:package').withWeight(0.5)],
            'kubejs:lockbox',
            [
                event.recipes.create.pressing('kubejs:cracked_lockbox', 'kubejs:cracked_lockbox'),
                event.recipes.create.pressing('kubejs:cracked_lockbox', 'kubejs:cracked_lockbox'),
                event.recipes.create.pressing('kubejs:cracked_lockbox', 'kubejs:cracked_lockbox')
            ]
        )
        .transitionalItem('kubejs:cracked_lockbox')
        .loops(2)
})

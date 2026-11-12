// priority: 8093

ServerEvents.recipes(event => {
// Sequenced Assembly

    event.recipes.create
        .sequenced_assembly(
            [Item('kubejs:brass_lockbox').withWeight(0.5), Item('kubejs:package').withWeight(0.5)],
            'kubejs:brass_lockbox',
            [
                event.recipes.create.pressing('kubejs:cracked_brass_lockbox', 'kubejs:cracked_brass_lockbox'),
                event.recipes.create.pressing('kubejs:cracked_brass_lockbox', 'kubejs:cracked_brass_lockbox'),
                event.recipes.create.pressing('kubejs:cracked_brass_lockbox', 'kubejs:cracked_brass_lockbox')
            ]
        )
        .transitionalItem('kubejs:cracked_brass_lockbox')
        .loops(2)
})

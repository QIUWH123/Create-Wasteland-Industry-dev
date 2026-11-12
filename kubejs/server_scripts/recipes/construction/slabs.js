// priority: 9689

ServerEvents.recipes(event => {
// Slab
    slabPair(event, 'normal', 'kubejs:depleted_dirt', 'kubejs:depleted_dirt_slab')
    event.shaped('kubejs:depleted_dirt', ['A', 'A'], { A: 'kubejs:depleted_dirt_slab' })
})

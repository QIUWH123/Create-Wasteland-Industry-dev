// priority: 9200

BlockEvents.modification(event => {
// Crafting Table And Furnace

    event.modify('minecraft:crafting_table', block => {
        block.setDestroySpeed(3)
        block.setSoundType('polished_deepslate')
        block.setRequiresTool(true)
        block.setExplosionResistance(5)
    })

    event.modify('minecraft:furnace', block => {
        block.setDestroySpeed(3)
        block.setSoundType('polished_deepslate')
        block.setRequiresTool(true)
        block.setExplosionResistance(5)
    })

// Rebar Blocks

    const rebar = [
        'tfmg:rebar_block',
        'tfmg:rebar_floor',
        'tfmg:rebar_wall',
        'tfmg:rebar_pile',
        'tfmg:rebar_stairs',
        'tfmg:rebar_pillar'
    ]
    rebar.forEach(id => {
        event.modify(id, block => {
            block.setRequiresTool(true)
        })
    })
})

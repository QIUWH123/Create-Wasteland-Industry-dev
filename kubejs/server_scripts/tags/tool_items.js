// priority: 4797

// Tool Item Membership

ServerEvents.tags('item', event => {
// ChemicalSprayer
    event.add('cwi:chemical_sprayer', [
        'createdieselgenerators:chemical_sprayer',
        'createdieselgenerators:chemical_sprayer_lighter'
    ])

// CuttingKnives
    event.add('c:tools/knife', ['ae2:nether_quartz_cutting_knife', 'ae2:certus_quartz_cutting_knife'])
    event.add('farmersdelight:tools/knives', ['ae2:nether_quartz_cutting_knife', 'ae2:certus_quartz_cutting_knife'])
    event.add('farmersdelight:straw_harvesters', ['ae2:nether_quartz_cutting_knife', 'ae2:certus_quartz_cutting_knife'])
    event.add('minecraft:breaks_decorated_pots', ['ae2:nether_quartz_cutting_knife', 'ae2:certus_quartz_cutting_knife'])

// CurvingHeads
    event.add('vintageimprovements:curving_heads', [
        '#cwi:ingots',
        '#cwi:sheets',
        '#cwi:nuggets',
        '#cwi:powders',
        '#cwi:wires',
        '#cwi:rods',
        '#cwi:blocks',
        'kubejs:rubber_block',
        'kubejs:industrial_rubber_block',
        'kubejs:capping_head'
    ])
})

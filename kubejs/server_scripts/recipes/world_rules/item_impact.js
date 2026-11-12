// priority: 9100

// Core Owns Execution; These Are Reloadable Item Impact Settings

ServerEvents.recipes(event => {
    const recipeId = id => id.replace(':', '/')

    const impacts = [
        [
            'kubejs:ash',
            2,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.sand.place',
                    'volume': 2,
                    'pitch': 2
                },
                {
                    'type': 'particle',
                    'dx': 0.5,
                    'dy': 0.3,
                    'dz': 0.5,
                    'speed': 0.1,
                    'count': 16,
                    'id': 'minecraft:falling_dust',
                    'block': 'minecraft:gravel'
                },
                {
                    'type': 'discard'
                }
            ]
        ],
        [
            'kubejs:dark_ash',
            2,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.sand.place',
                    'volume': 2,
                    'pitch': 2
                },
                {
                    'type': 'particle',
                    'dx': 0.5,
                    'dy': 0.3,
                    'dz': 0.5,
                    'speed': 0.1,
                    'count': 16,
                    'id': 'minecraft:falling_dust',
                    'block': 'minecraft:deepslate'
                },
                {
                    'type': 'discard'
                }
            ]
        ],
        [
            'create:polished_rose_quartz',
            2,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.amethyst_block.break',
                    'volume': 0.8,
                    'pitch': 1.2
                },
                {
                    'type': 'particle',
                    'dx': 0.3,
                    'dy': 0.3,
                    'dz': 0.3,
                    'speed': 0.1,
                    'count': 4,
                    'id': 'minecraft:electric_spark'
                },
                {
                    'type': 'replace_item',
                    'output': {
                        'id': 'kubejs:damaged_polished_rose_quartz'
                    }
                }
            ]
        ],
        [
            'create:precision_mechanism',
            3,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.chain.break',
                    'volume': 0.6,
                    'pitch': 1.2
                },
                {
                    'type': 'particle',
                    'dx': 0.3,
                    'dy': 0.3,
                    'dz': 0.3,
                    'speed': 0.1,
                    'count': 12,
                    'id': 'minecraft:ash'
                },
                {
                    'type': 'replace_item',
                    'output': {
                        'id': 'kubejs:damaged_precision_mechanism'
                    }
                }
            ]
        ],
        [
            'naturescompass:naturescompass',
            3,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.glass.break',
                    'volume': 0.4,
                    'pitch': 1.8
                },
                {
                    'type': 'particle',
                    'dx': 0.3,
                    'dy': 0.3,
                    'dz': 0.3,
                    'speed': 0.1,
                    'count': 4,
                    'id': 'minecraft:electric_spark'
                },
                {
                    'type': 'replace_item',
                    'output': {
                        'id': 'kubejs:damaged_natures_compass'
                    }
                }
            ]
        ],
        [
            'create_connected:control_chip',
            2,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.comparator.click',
                    'volume': 0.5,
                    'pitch': 1.5
                },
                {
                    'type': 'particle',
                    'dx': 0.3,
                    'dy': 0.3,
                    'dz': 0.3,
                    'speed': 0.1,
                    'count': 4,
                    'id': 'minecraft:electric_spark'
                },
                {
                    'type': 'replace_item',
                    'output': {
                        'id': 'kubejs:damaged_control_chip'
                    }
                }
            ]
        ],
        [
            'create:electron_tube',
            2,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.glass.break',
                    'volume': 0.4,
                    'pitch': 1.8
                },
                {
                    'type': 'particle',
                    'dx': 0.3,
                    'dy': 0.3,
                    'dz': 0.3,
                    'speed': 0.1,
                    'count': 4,
                    'id': 'minecraft:electric_spark'
                },
                {
                    'type': 'replace_item',
                    'output': {
                        'id': 'kubejs:damaged_electron_tube'
                    }
                }
            ]
        ],
        [
            'minecraft:glass',
            2,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.glass.break',
                    'volume': 1,
                    'pitch': 1
                },
                {
                    'type': 'particle',
                    'dx': 0.3,
                    'dy': 0.3,
                    'dz': 0.3,
                    'speed': 0.1,
                    'count': 20,
                    'id': 'minecraft:block',
                    'block': 'minecraft:glass'
                },
                {
                    'type': 'discard'
                }
            ]
        ],
        [
            'kubejs:devitrified_glass',
            4,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.glass.break',
                    'volume': 1,
                    'pitch': 1
                },
                {
                    'type': 'particle',
                    'dx': 0.3,
                    'dy': 0.3,
                    'dz': 0.3,
                    'speed': 0.1,
                    'count': 20,
                    'id': 'minecraft:block',
                    'block': 'minecraft:glass'
                },
                {
                    'type': 'discard'
                }
            ]
        ],
        [
            'kubejs:devitrified_glass',
            2,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.glass.break',
                    'volume': 1,
                    'pitch': 1
                },
                {
                    'type': 'particle',
                    'dx': 0.3,
                    'dy': 0.3,
                    'dz': 0.3,
                    'speed': 0.1,
                    'count': 20,
                    'id': 'minecraft:block',
                    'block': 'minecraft:glass'
                },
                {
                    'type': 'replace_item',
                    'output': {
                        'id': 'kubejs:cracked_glass'
                    }
                }
            ]
        ],
        [
            'kubejs:cracked_glass',
            2,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.glass.break',
                    'volume': 1,
                    'pitch': 1
                },
                {
                    'type': 'particle',
                    'dx': 0.3,
                    'dy': 0.3,
                    'dz': 0.3,
                    'speed': 0.1,
                    'count': 20,
                    'id': 'minecraft:block',
                    'block': 'minecraft:glass'
                },
                {
                    'type': 'discard'
                }
            ]
        ],
        [
            'minecraft:tnt',
            6,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:entity.generic.explode',
                    'volume': 1,
                    'pitch': 1
                },
                {
                    'type': 'particle',
                    'dx': 0.5,
                    'dy': 0.5,
                    'dz': 0.5,
                    'speed': 0.1,
                    'count': 10,
                    'id': 'minecraft:explosion'
                },
                {
                    'type': 'explosion',
                    'strength': 2,
                    'fire': false,
                    'interaction': 'TNT'
                },
                {
                    'type': 'discard'
                }
            ]
        ],
        [
            'ae2:tiny_tnt',
            6,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:entity.generic.explode',
                    'volume': 0.5,
                    'pitch': 1
                },
                {
                    'type': 'particle',
                    'dx': 0,
                    'dy': 0,
                    'dz': 0,
                    'speed': 0,
                    'count': 1,
                    'id': 'minecraft:explosion'
                },
                {
                    'type': 'explosion',
                    'strength': 1,
                    'fire': false,
                    'interaction': 'BLOCK'
                },
                {
                    'type': 'discard'
                }
            ]
        ],
        [
            'minecraft:gunpowder',
            4,
            [
                {
                    'type': 'sound',
                    'id': 'minecraft:block.sand.place',
                    'volume': 2,
                    'pitch': 2
                },
                {
                    'type': 'particle',
                    'dx': 0.5,
                    'dy': 0.3,
                    'dz': 0.5,
                    'speed': 0.1,
                    'count': 16,
                    'id': 'minecraft:falling_dust',
                    'block': 'minecraft:gravel'
                },
                {
                    'type': 'place_block',
                    'block': 'minecraft:fire'
                },
                {
                    'type': 'discard'
                }
            ]
        ]
    ]
    impacts.forEach(([input, height, actions]) => {
        if (!Item.exists(input) || actions.some(a => a.type === 'replace_item' && !Item.exists(a.output.id))) return
        event.recipes.cwi.item_impact(input, height, actions).id(`cwi:world/impact/${recipeId(input)}/${height}`)
    })
})

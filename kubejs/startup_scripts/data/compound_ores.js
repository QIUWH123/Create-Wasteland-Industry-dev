// priority: 9798

global.compoundOreTypes = {
// Uraninite: {
// Id: 'uraninite', RealId: 'uraninite', Mod: 'kubejs', Colored: False,
// Hardness: 4, Resistance: 6, Sound: 'amethyst', RequiredTool: 'iron', Process: False,
// ItemTexture: 'kubejs:item/ores/uraninite', BlockTexture: 'kubejs:block/ores/uraninite_side'
// },
// Gravitite: {
// Id: 'gravitite', RealId: 'gravitite', Mod: 'kubejs', Colored: False,
// Hardness: 6, Resistance: 12, Sound: 'amethyst', RequiredTool: 'diamond', Process: False,
// ItemTexture: 'kubejs:item/ores/gravitite', BlockTexture: 'kubejs:block/ores/gravitite_side'
// },

    cassiterite: {
        id: 'cassiterite',
        realId: 'cassiterite',
        mod: 'kubejs',
        colored: true,
        hardness: 4,
        resistance: 6,
        sound: 'stone',
        requiredTool: 'stone',
        process: true,
        color: '#5c5c54',
        texture: 'kubejs:block/ores/cassiterite'
    },
    cooperite: {
        id: 'cooperite',
        realId: 'cooperite',
        mod: 'kubejs',
        colored: true,
        hardness: 6,
        resistance: 12,
        sound: 'ancient_debris',
        requiredTool: 'iron',
        process: true,
        color: '#b5b4a5',
        texture: 'kubejs:block/ores/cooperite'
    },
    chalcocite: {
        id: 'chalcocite',
        realId: 'chalcocite',
        mod: 'kubejs',
        colored: true,
        hardness: 4.5,
        resistance: 8,
        sound: 'stone',
        requiredTool: 'stone',
        process: true,
        color: '#444d5d',
        texture: 'kubejs:block/ores/chalcocite'
    },
    magnesite: {
        id: 'magnesite',
        realId: 'magnesite',
        mod: 'kubejs',
        colored: true,
        hardness: 2.5,
        resistance: 5,
        sound: 'stone',
        requiredTool: 'stone',
        process: true,
        color: '#d79552',
        texture: 'kubejs:block/ores/magnesite'
    },
    magnetite: {
        id: 'magnetite',
        realId: 'magnetite',
        mod: 'kubejs',
        colored: true,
        hardness: 6,
        resistance: 8,
        sound: 'stone',
        requiredTool: 'stone',
        process: true,
        color: '#5c5d66',
        texture: 'kubejs:block/ores/magnetite'
    },
    halite: {
        id: 'halite',
        realId: 'halite',
        mod: 'kubejs',
        colored: false,
        hardness: 3,
        resistance: 5,
        sound: 'calcite',
        requiredTool: 'wooden',
        process: false,
        color: '#000000',
        texture: 'kubejs:block/ores/halite',
        itemTexture: 'tfc:item/ore/halite'
    },
    chromite: {
        id: 'chromite',
        realId: 'chromite',
        mod: 'kubejs',
        colored: true,
        hardness: 4,
        resistance: 6,
        sound: 'stone',
        requiredTool: 'stone',
        process: true,
        color: '#a66c5b',
        texture: 'kubejs:block/ores/chromite'
    },
    pentlandite: {
        id: 'pentlandite',
        realId: 'pentlandite',
        mod: 'kubejs',
        colored: true,
        hardness: 3,
        resistance: 6,
        sound: 'calcite',
        requiredTool: 'wooden',
        process: true,
        color: '#867c72',
        texture: 'kubejs:block/ores/pentlandite'
    },
    sphalerite: {
        id: 'sphalerite',
        realId: 'sphalerite',
        mod: 'kubejs',
        colored: true,
        hardness: 3,
        resistance: 6,
        sound: 'stone',
        requiredTool: 'wooden',
        process: true,
        color: '#95968d',
        texture: 'kubejs:block/ores/sphalerite'
    },
    rutile: {
        id: 'rutile',
        realId: 'rutile',
        mod: 'kubejs',
        colored: true,
        hardness: 4,
        resistance: 6,
        sound: 'stone',
        requiredTool: 'iron',
        process: true,
        color: '#c3434c',
        texture: 'kubejs:block/ores/rutile_side'
    },
    hematite: {
        id: 'hematite',
        realId: 'crimsite',
        mod: 'create',
        colored: true,
        hardness: 6,
        resistance: 8,
        sound: 'stone',
        requiredTool: 'iron',
        process: true,
        color: '#923c44',
        texture: 'create:block/palettes/stone_types/natural/crimsite_0'
    },
    azurite: {
        id: 'azurite',
        realId: 'asurine',
        mod: 'create',
        colored: true,
        hardness: 3,
        resistance: 4,
        sound: 'amethyst',
        requiredTool: 'stone',
        process: true,
        color: '#6b98b4',
        texture: 'create:block/palettes/stone_types/natural/asurine_0'
    },
    malachite: {
        id: 'malachite',
        realId: 'veridium',
        mod: 'create',
        colored: true,
        hardness: 3,
        resistance: 4,
        sound: 'amethyst',
        requiredTool: 'stone',
        process: true,
        color: '#407e6d',
        texture: 'create:block/palettes/stone_types/natural/veridium_0'
    },
    petzite: {
        id: 'petzite',
        realId: 'ochrum',
        mod: 'create',
        colored: true,
        hardness: 4,
        resistance: 6,
        sound: 'stone',
        requiredTool: 'iron',
        process: true,
        color: '#b89b5f',
        texture: 'create:block/palettes/stone_types/natural/ochrum_0'
    },
    lignite: {
        id: 'lignite',
        realId: 'lignite',
        mod: 'tfmg',
        colored: true,
        hardness: 1,
        resistance: 1.5,
        sound: 'mud',
        requiredTool: 'wooden',
        process: false,
        color: '#000000',
        texture: 'tfmg:block/lignite',
        itemTexture: 'tfc:item/ore/lignite'
    },
    sulfur: {
        id: 'sulfur',
        realId: 'sulfur',
        mod: 'tfmg',
        colored: true,
        hardness: 1.5,
        resistance: 2,
        sound: 'ancient_debris',
        requiredTool: 'wooden',
        process: false,
        color: '#000000',
        texture: 'tfmg:block/sulfur',
        itemTexture: 'kubejs:item/ores/sulfur'
    },
    bauxite: {
        id: 'bauxite',
        realId: 'bauxite',
        mod: 'tfmg',
        colored: true,
        hardness: 3,
        resistance: 4,
        sound: 'deepslate',
        requiredTool: 'stone',
        process: true,
        color: '#5f3938',
        texture: 'tfmg:block/palettes/stone_types/natural/bauxite_0'
    },
    galena: {
        id: 'galena',
        realId: 'galena',
        mod: 'tfmg',
        colored: true,
        hardness: 3,
        resistance: 5,
        sound: 'stone',
        requiredTool: 'stone',
        process: true,
        color: '#413d74',
        texture: 'tfmg:block/palettes/stone_types/natural/galena_0'
    }
}

// Shared Ore Separation Values For Recipes And JEI Planning

global.oreProcessing = {
    powderCount: 2,
    extraPowderChance: 0.75,
    vibratingChance: 0.32,
    centrifugingChance: 0.42,
    flotationChance: 0.37,
    regrindingChance: 0.3
}

global.productionMaps = {
    cassiterite: {
        main: 'tin',
        sulfur: false,
        leachable: false,
        hostRocks: [
            ['granite', 0.71],
            ['rhyolite', 0.32]
        ],
        by: [
            ['molybdenum', 0.019],
            ['copper', 0.021],
            ['iron', 0.067]
        ]
    },
    cooperite: {
        main: 'platinum',
        sulfur: true,
        leachable: false,
        hostRocks: [
            ['darkslate', 0.79],
            ['phyllite', 0.22]
        ],
        by: [['nickel', 0.031]]
    },
    chalcocite: {
        main: 'copper',
        sulfur: true,
        leachable: true,
        hostRocks: [
            ['diorite', 0.61],
            ['granite', 0.39]
        ],
        by: [
            ['molybdenum', 0.049],
            ['gold', 0.021]
        ]
    },
    magnesite: {
        main: 'magnesium',
        sulfur: false,
        leachable: true,
        hostRocks: [
            ['quartzite', 0.51],
            ['shale', 0.49]
        ],
        by: [['lithium', 0.021]]
    },
    magnetite: {
        main: 'iron',
        sulfur: false,
        leachable: false,
        hostRocks: [
            ['quartzite', 0.62],
            ['gneiss', 0.41]
        ],
        by: [
            ['vanadium', 0.061],
            ['titanium', 0.029]
        ]
    },
    chromite: {
        main: 'chromium',
        sulfur: false,
        leachable: false,
        hostRocks: [
            ['darkslate', 0.78],
            ['phyllite', 0.19]
        ],
        by: [
            ['magnesium', 0.18],
            ['iron', 0.101],
            ['aluminum', 0.051]
        ]
    },
    pentlandite: {
        main: 'nickel',
        sulfur: true,
        leachable: true,
        hostRocks: [
            ['darkslate', 0.79],
            ['phyllite', 0.22]
        ],
        by: [
            ['cobalt', 0.049],
            ['iron', 0.298]
        ]
    },
    sphalerite: {
        main: 'zinc',
        sulfur: true,
        leachable: true,
        hostRocks: [
            ['shale', 0.58],
            ['quartzite', 0.42]
        ],
        by: [
            ['iron', 0.097],
            ['lead', 0.021]
        ]
    },
    rutile: {
        main: 'titanium',
        sulfur: false,
        leachable: false,
        hostRocks: [
            ['gneiss', 0.63],
            ['schist', 0.37]
        ],
        by: []
    },
    hematite: {
        main: 'iron',
        sulfur: false,
        leachable: false,
        hostRocks: [
            ['quartzite', 0.61],
            ['gneiss', 0.43]
        ],
        by: []
    },
    azurite: {
        main: 'copper',
        sulfur: false,
        leachable: true,
        hostRocks: [
            ['granite', 0.59],
            ['diorite', 0.38]
        ],
        by: [['silver', 0.011]]
    },
    malachite: {
        main: 'copper',
        sulfur: false,
        leachable: true,
        hostRocks: [
            ['granite', 0.57],
            ['diorite', 0.36]
        ],
        by: [['silver', 0.009]]
    },
    petzite: {
        main: 'gold',
        sulfur: false,
        leachable: false,
        hostRocks: [
            ['rhyolite', 0.64],
            ['andesite', 0.33]
        ],
        by: [['silver', 0.101]]
    },
    bauxite: {
        main: 'aluminum',
        sulfur: false,
        leachable: false,
        hostRocks: [
            ['claystone', 0.76],
            ['conglomerate', 0.18]
        ],
        by: []
    },
    galena: {
        main: 'lead',
        sulfur: true,
        leachable: true,
        hostRocks: [
            ['shale', 0.55],
            ['quartzite', 0.44]
        ],
        by: [
            ['zinc', 0.061],
            ['silver', 0.008]
        ]
    }
}

// priority: 9799

global.stoneGravelMiningTiers = {
    wooden: null,
    stone: 'wooden',
    iron: 'stone'
}

// Representative Intact Rock Strengths Follow Hoek's Practical Rock Engineering, Rock Mass Properties, Table 3
// Stone, Deepslate, Diorite, Andesite, Conglomerate, And Darkslate Use Strengths Calibrated To Their Previous Hardness

global.stoneTypes = {
    stone: {
        id: 'stone',
        compressiveStrengthMPa: 81,
        miningTier: 'stone',
        sound: 'stone',
        color: '#7F7F7F',
        items: {
            block: 'minecraft:stone',
            cobblestone: 'minecraft:cobblestone',
            gravel: 'minecraft:gravel',
            powder: 'kubejs:stone_powder'
        }
    },
    deepslate: {
        id: 'deepslate',
        compressiveStrengthMPa: 153,
        miningTier: 'stone',
        sound: 'deepslate',
        color: '#3A3A3A',
        items: {
            block: 'minecraft:deepslate',
            cobblestone: 'minecraft:cobbled_deepslate',
            gravel: 'kubejs:deepslate_gravel',
            powder: 'kubejs:deepslate_powder'
        }
    },
    granite: {
        id: 'granite',
        compressiveStrengthMPa: 260,
        miningTier: 'iron',
        sound: 'stone',
        color: '#C08080',
        items: {
            block: 'minecraft:granite',
            cobblestone: 'kubejs:cobbled_granite',
            gravel: 'kubejs:granite_gravel',
            powder: 'kubejs:granite_powder'
        }
    },
    diorite: {
        id: 'diorite',
        compressiveStrengthMPa: 225,
        miningTier: 'iron',
        sound: 'stone',
        color: '#C4C4C4',
        items: {
            block: 'minecraft:diorite',
            cobblestone: 'kubejs:cobbled_diorite',
            gravel: 'kubejs:diorite_gravel',
            powder: 'kubejs:diorite_powder'
        }
    },
    andesite: {
        id: 'andesite',
        compressiveStrengthMPa: 193,
        miningTier: 'iron',
        sound: 'stone',
        color: '#8C8C8C',
        items: {
            block: 'minecraft:andesite',
            cobblestone: 'kubejs:cobbled_andesite',
            gravel: 'kubejs:andesite_gravel',
            powder: 'kubejs:andesite_powder'
        }
    },
    basalt: {
        id: 'basalt',
        compressiveStrengthMPa: 230,
        miningTier: 'iron',
        sound: 'stone',
        color: '#2A2A2A',
        items: {
            block: 'minecraft:basalt',
            cobblestone: 'kubejs:cobbled_basalt',
            gravel: 'kubejs:basalt_gravel',
            powder: 'kubejs:basalt_powder'
        }
    },
    claystone: {
        id: 'claystone',
        compressiveStrengthMPa: 40,
        miningTier: 'wooden',
        sound: 'deepslate',
        color: '#B0965F',
        items: {
            block: 'kubejs:claystone',
            cobblestone: 'kubejs:cobbled_claystone',
            gravel: 'kubejs:claystone_gravel',
            powder: 'kubejs:claystone_powder'
        }
    },
    schist: {
        id: 'schist',
        compressiveStrengthMPa: 65,
        miningTier: 'stone',
        sound: 'stone',
        color: '#8A8A8A',
        items: {
            block: 'kubejs:schist',
            cobblestone: 'kubejs:cobbled_schist',
            gravel: 'kubejs:schist_gravel',
            powder: 'kubejs:schist_powder'
        }
    },
    gneiss: {
        id: 'gneiss',
        compressiveStrengthMPa: 200,
        miningTier: 'iron',
        sound: 'stone',
        color: '#9A8B7A',
        items: {
            block: 'kubejs:gneiss',
            cobblestone: 'kubejs:cobbled_gneiss',
            gravel: 'kubejs:gneiss_gravel',
            powder: 'kubejs:gneiss_powder'
        }
    },
    rhyolite: {
        id: 'rhyolite',
        compressiveStrengthMPa: 175,
        miningTier: 'iron',
        sound: 'stone',
        color: '#C0B0A0',
        items: {
            block: 'kubejs:rhyolite',
            cobblestone: 'kubejs:cobbled_rhyolite',
            gravel: 'kubejs:rhyolite_gravel',
            powder: 'kubejs:rhyolite_powder'
        }
    },
    shale: {
        id: 'shale',
        compressiveStrengthMPa: 50,
        miningTier: 'stone',
        sound: 'deepslate',
        color: '#5d5d5d',
        items: {
            block: 'kubejs:shale',
            cobblestone: 'kubejs:cobbled_shale',
            gravel: 'kubejs:shale_gravel',
            powder: 'kubejs:shale_powder'
        }
    },
    conglomerate: {
        id: 'conglomerate',
        compressiveStrengthMPa: 110,
        miningTier: 'stone',
        sound: 'stone',
        color: '#4a2318',
        items: {
            block: 'kubejs:conglomerate',
            cobblestone: 'kubejs:cobbled_conglomerate',
            gravel: 'kubejs:conglomerate_gravel',
            powder: 'kubejs:conglomerate_powder'
        }
    },
    phyllite: {
        id: 'phyllite',
        compressiveStrengthMPa: 75,
        miningTier: 'stone',
        sound: 'stone',
        color: '#606769',
        items: {
            block: 'kubejs:phyllite',
            cobblestone: 'kubejs:cobbled_phyllite',
            gravel: 'kubejs:phyllite_gravel',
            powder: 'kubejs:phyllite_powder'
        }
    },
    quartzite: {
        id: 'quartzite',
        compressiveStrengthMPa: 275,
        miningTier: 'wooden',
        sound: 'stone',
        color: '#b59f63',
        items: {
            block: 'kubejs:quartzite',
            cobblestone: 'kubejs:cobbled_quartzite',
            gravel: 'kubejs:quartzite_gravel',
            powder: 'kubejs:quartzite_powder'
        }
    },
    darkslate: {
        id: 'darkslate',
        compressiveStrengthMPa: 203,
        miningTier: 'iron',
        sound: 'deepslate',
        color: '#232121',
        items: {
            block: 'kubejs:darkslate',
            cobblestone: 'kubejs:cobbled_darkslate',
            gravel: 'kubejs:darkslate_gravel',
            powder: 'kubejs:darkslate_powder'
        }
    }
}

// priority: 4798

// CobbledStones
const cobbledStones = [
    'minecraft:cobblestone',
    'minecraft:cobbled_deepslate',
    'kubejs:cobbled_andesite',
    'kubejs:cobbled_diorite',
    'kubejs:cobbled_granite',
    'kubejs:cobbled_schist',
    'kubejs:cobbled_gneiss',
    'kubejs:cobbled_rhyolite',
    'kubejs:cobbled_shale',
    'kubejs:cobbled_basalt',
    'kubejs:cobbled_phyllite',
    'kubejs:cobbled_darkslate',
    'kubejs:cobbled_claystone',
    'kubejs:cobbled_quartzite',
    'kubejs:cobbled_conglomerate'
]

if (hasAdAstra) {
    cobbledStones.push(
        'ad_astra:moon_cobblestone',
        'ad_astra:glacio_cobblestone',
        'ad_astra:mars_cobblestone',
        'ad_astra:mercury_cobblestone'
    )
}

// MoltenHotFluids
const moltenHotFluids = [
    getMaterial('aluminum', 'fluid'),
    getMaterial('vanadium', 'fluid'),
    getMaterial('tin', 'fluid'),
    getMaterial('silver', 'fluid'),
    getMaterial('andesite_alloy', 'fluid'),
    getMaterial('zinc', 'fluid'),
    getMaterial('gold', 'fluid'),
    getMaterial('iron', 'fluid'),
    'kubejs:molten_pig_iron',
    'kubejs:molten_undeoxidized_steel',
    getMaterial('cast_iron', 'fluid'),
    getMaterial('copper', 'fluid'),
    getMaterial('brass', 'fluid'),
    getMaterial('lead', 'fluid'),
    getMaterial('cobalt', 'fluid'),
    getMaterial('nickel', 'fluid'),
    getMaterial('constantan', 'fluid'),
    getMaterial('bronze', 'fluid'),
    getMaterial('electrum', 'fluid'),
    'kubejs:molten_slag',
    getMaterial('silicon', 'fluid'),
    'kubejs:molten_glass'
]

// WaterFluids
const waterFluids = ['minecraft:water', 'minecraft:flowing_water']

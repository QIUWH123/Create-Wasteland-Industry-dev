// priority: 9797

global.retiredCreateAdditionParts = [
    ['brass', 'rod'],
    ['copper', 'rod'],
    ['copper', 'wire'],
    ['electrum', 'rod'],
    ['electrum', 'wire'],
    ['gold', 'rod'],
    ['gold', 'wire'],
    ['iron', 'rod'],
    ['iron', 'wire']
].map(([material, form]) => ({ material: material, form: form, id: `createaddition:${material}_${form}` }))

global.outPutMaterial = [
    ['aluminum', false],
    ['cobalt', true],
    ['copper', true],
    ['gold', true],
    ['iron', true],
    ['lithium', true],
    ['magnesium', true],
    ['chromium', false],
    ['titanium', false],
    ['platinum', false],
    ['nickel', true],
    ['silver', true],
    ['molybdenum', true],
    ['vanadium', true],
    ['lead', true],
    ['zinc', true],
    ['tin', true]
]

// Representative Stiffness Estimates In GPa For Packed Materials Outside The Material Table

global.packedMaterialStiffness = {
    carbonFiber: 70,
    rubber: 0.005,
    industrialRubber: 0.02,
    charcoal: 2,
    rawOre: 60
}

// ₀₁₂₃₄₅₆₇₈₉
global.materialTypes = {
// Alloys
    andesite_alloy: {
        id: 'andesite_alloy',
        type: 'alloy',
        formula: '?',
        mp: 1198,
        stiffness: 156,
        fluid: 'kubejs:molten_andesite_alloy',
        items: {
            powder: 'kubejs:andesite_alloy_powder',
            nugget: 'kubejs:andesite_alloy_nugget',
            ingot: 'create:andesite_alloy',
            rod: 'kubejs:andesite_alloy_rod',
            wire: 'kubejs:andesite_alloy_wire',
            sheet: 'kubejs:andesite_alloy_sheet',
            spring: 'kubejs:andesite_alloy_spring',
            block: 'create:andesite_alloy_block'
        }
    },
    brass: {
        id: 'brass',
        type: 'alloy',
        formula: 'CuZn',
        mp: 1153,
        stiffness: 108,
        properties: {
            tensileStrengthMPa: 372,
            elongationPercent: 45,
            densityGramsPerCm3: 8.39,
            liquidusCelsius: 904
        },
        fluid: 'kubejs:molten_brass',
        items: {
            powder: 'kubejs:brass_powder',
            ingot: 'create:brass_ingot',
            nugget: 'create:brass_nugget',
            sheet: 'create:brass_sheet',
            rod: 'kubejs:brass_rod',
            wire: 'kubejs:brass_wire',
            spring: 'kubejs:brass_spring',
            block: 'create:brass_block'
        }
    },
    bronze: {
        id: 'bronze',
        type: 'alloy',
        formula: 'Cu₃Sn',
        mp: 1217,
        stiffness: 113,
        properties: {
            tensileStrengthMPa: 379,
            elongationPercent: 16,
            densityGramsPerCm3: 8.77,
            liquidusCelsius: 999
        },
        fluid: 'kubejs:molten_bronze',
        items: {
            powder: 'kubejs:bronze_powder',
            ingot: 'kubejs:bronze_ingot',
            nugget: 'kubejs:bronze_nugget',
            sheet: 'kubejs:bronze_sheet',
            rod: 'kubejs:bronze_rod',
            wire: 'kubejs:bronze_wire',
            spring: 'kubejs:bronze_spring',
            block: 'kubejs:bronze_block'
        }
    },
    stainless_steel: {
        id: 'stainless_steel',
        type: 'alloy',
        formula: 'Fe₃₂Cr₈Ni₄Mo',
        mp: 1783,
        stiffness: 208,
        properties: {
            tensileStrengthMPa: 825,
            elongationPercent: 20,
            densityGramsPerCm3: 7.90,
            liquidusCelsius: 1400
        },
        fluid: 'kubejs:molten_stainless_steel',
        items: {
            powder: 'kubejs:stainless_steel_powder',
            ingot: 'kubejs:stainless_steel_ingot',
            nugget: 'kubejs:stainless_steel_nugget',
            sheet: 'kubejs:stainless_steel_sheet',
            rod: 'kubejs:stainless_steel_rod',
            wire: 'kubejs:stainless_steel_wire',
            spring: 'kubejs:stainless_steel_spring',
            block: 'kubejs:stainless_steel_block'
        }
    },
    constantan: {
        id: 'constantan',
        type: 'alloy',
        formula: 'Cu₃Ni',
        mp: 1525,
        stiffness: 160,
        fluid: 'kubejs:molten_constantan',
        items: {
            powder: 'kubejs:constantan_powder',
            ingot: 'tfmg:constantan_ingot',
            nugget: 'tfmg:constantan_nugget',
            sheet: 'kubejs:constantan_sheet',
            rod: 'kubejs:constantan_rod',
            wire: 'kubejs:constantan_wire',
            spring: 'kubejs:constantan_spring',
            block: 'tfmg:constantan_block'
        }
    },
    electrum: {
        id: 'electrum',
        type: 'alloy',
        formula: 'Au₃Ag',
        mp: 1213,
        stiffness: 75,
        fluid: 'kubejs:molten_electrum',
        items: {
            powder: 'kubejs:electrum_powder',
            ingot: 'createaddition:electrum_ingot',
            nugget: 'createaddition:electrum_nugget',
            sheet: 'createaddition:electrum_sheet',
            rod: 'kubejs:electrum_rod',
            wire: 'kubejs:electrum_wire',
            spring: 'kubejs:electrum_spring',
            block: 'createaddition:electrum_block'
        }
    },
    netherite: {
        id: 'netherite',
        type: 'alloy',
        formula: '?',
        mp: 4876,
        stiffness: 539,
        properties: {
            tensileStrengthMPa: 1250,
            elongationPercent: 10
        },
        fluid: 'kubejs:molten_netherite',
        items: {
            powder: 'kubejs:netherite_powder',
            ingot: 'minecraft:netherite_ingot',
            nugget: 'kubejs:netherite_nugget',
            sheet: 'kubejs:netherite_sheet',
            rod: 'kubejs:netherite_rod',
            wire: 'kubejs:netherite_wire',
            spring: 'kubejs:netherite_spring',
            block: 'minecraft:netherite_block'
        }
    },

// Metals
    aluminum: {
        id: 'aluminum',
        type: 'metal',
        formula: 'Al',
        mp: 933,
        stiffness: 70,
        fluid: 'kubejs:molten_aluminum',
        items: {
            powder: 'kubejs:aluminum_powder',
            ingot: 'tfmg:aluminum_ingot',
            nugget: 'tfmg:aluminum_nugget',
            sheet: 'tfmg:aluminum_sheet',
            rod: 'kubejs:aluminum_rod',
            wire: 'kubejs:aluminum_wire',
            spring: 'kubejs:aluminum_spring',
            block: 'tfmg:aluminum_block'
        }
    },
    cast_iron: {
        id: 'cast_iron',
        type: 'metal',
        formula: 'Fe',
        mp: 1473,
        stiffness: 142,
        fluid: 'kubejs:molten_cast_iron',
        items: {
            powder: 'kubejs:cast_iron_powder',
            ingot: 'tfmg:cast_iron_ingot',
            nugget: 'tfmg:cast_iron_nugget',
            sheet: 'tfmg:cast_iron_sheet',
            rod: 'kubejs:cast_iron_rod',
            wire: 'kubejs:cast_iron_wire',
            spring: 'kubejs:cast_iron_spring',
            block: 'tfmg:cast_iron_block'
        }
    },
    cobalt: {
        id: 'cobalt',
        type: 'metal',
        formula: 'Co',
        mp: 1768,
        stiffness: 210,
        fluid: 'kubejs:molten_cobalt',
        items: {
            powder: 'kubejs:cobalt_powder',
            ingot: 'kubejs:cobalt_ingot',
            nugget: 'kubejs:cobalt_nugget',
            sheet: 'kubejs:cobalt_sheet',
            rod: 'kubejs:cobalt_rod',
            wire: 'kubejs:cobalt_wire',
            spring: 'kubejs:cobalt_spring',
            block: 'kubejs:cobalt_block'
        }
    },
    copper: {
        id: 'copper',
        type: 'metal',
        formula: 'Cu',
        mp: 1358,
        stiffness: 120,
        properties: {
            tensileStrengthMPa: 290,
            elongationPercent: 14,
            densityGramsPerCm3: 8.91,
            liquidusCelsius: 1083
        },
        fluid: 'kubejs:molten_copper',
        items: {
            powder: 'kubejs:copper_powder',
            ingot: 'minecraft:copper_ingot',
            nugget: 'create:copper_nugget',
            sheet: 'create:copper_sheet',
            rod: 'kubejs:copper_rod',
            wire: 'kubejs:copper_wire',
            spring: 'kubejs:copper_spring',
            block: 'minecraft:copper_block'
        }
    },
    gold: {
        id: 'gold',
        type: 'metal',
        formula: 'Au',
        mp: 1337,
        stiffness: 79,
        properties: {
            tensileStrengthMPa: 138,
            elongationPercent: 36
        },
        fluid: 'kubejs:molten_gold',
        items: {
            powder: 'kubejs:gold_powder',
            ingot: 'minecraft:gold_ingot',
            nugget: 'minecraft:gold_nugget',
            sheet: 'create:golden_sheet',
            rod: 'kubejs:gold_rod',
            wire: 'kubejs:gold_wire',
            spring: 'kubejs:gold_spring',
            block: 'minecraft:gold_block'
        }
    },
    industrial_iron: {
        id: 'industrial_iron',
        type: 'metal',
        formula: 'Fe',
        mp: 1503,
        stiffness: 210,
        fluid: 'kubejs:molten_industrial_iron',
        items: {
            powder: 'kubejs:industrial_iron_powder',
            ingot: 'kubejs:industrial_iron_ingot',
            nugget: 'kubejs:industrial_iron_nugget',
            sheet: 'kubejs:industrial_iron_sheet',
            rod: 'kubejs:industrial_iron_rod',
            wire: 'kubejs:industrial_iron_wire',
            spring: 'kubejs:industrial_iron_spring',
            block: 'create:industrial_iron_block'
        }
    },
    rusted_iron: {
        id: 'rusted_iron',
        type: 'metal',
        formula: 'Fe',
        mp: 1257,
        stiffness: 186,
        fluid: null,
        items: {
            powder: 'kubejs:rusted_iron_powder',
            ingot: 'kubejs:rusted_iron_ingot',
            nugget: 'kubejs:rusted_iron_nugget',
            sheet: 'kubejs:rusted_iron_sheet',
            rod: 'kubejs:rusted_iron_rod',
            wire: 'kubejs:rusted_iron_wire',
            spring: 'kubejs:rusted_iron_spring',
            block: 'kubejs:rusted_iron_block'
        }
    },
    iron: {
        id: 'iron',
        type: 'metal',
        formula: 'Fe',
        mp: 1443,
        stiffness: 196,
        properties: {
            tensileStrengthMPa: 270,
            elongationPercent: 49.3
        },
        fluid: 'kubejs:molten_iron',
        items: {
            powder: 'kubejs:iron_powder',
            ingot: 'minecraft:iron_ingot',
            nugget: 'minecraft:iron_nugget',
            sheet: 'create:iron_sheet',
            rod: 'kubejs:iron_rod',
            wire: 'kubejs:iron_wire',
            spring: 'kubejs:iron_spring',
            block: 'minecraft:iron_block'
        }
    },
    lead: {
        id: 'lead',
        type: 'metal',
        formula: 'Pb',
        mp: 601,
        stiffness: 16,
        fluid: 'kubejs:molten_lead',
        items: {
            powder: 'kubejs:lead_powder',
            ingot: 'tfmg:lead_ingot',
            nugget: 'tfmg:lead_nugget',
            sheet: 'tfmg:lead_sheet',
            rod: 'kubejs:lead_rod',
            wire: 'kubejs:lead_wire',
            spring: 'kubejs:lead_spring',
            block: 'tfmg:lead_block'
        }
    },
    lithium: {
        id: 'lithium',
        type: 'metal',
        formula: 'Li',
        mp: 453,
        stiffness: 7,
        fluid: 'kubejs:molten_lithium',
        items: {
            powder: 'kubejs:lithium_powder',
            ingot: 'tfmg:lithium_ingot',
            nugget: 'tfmg:lithium_nugget',
            sheet: 'kubejs:lithium_sheet',
            rod: 'kubejs:lithium_rod',
            wire: 'kubejs:lithium_wire',
            spring: 'kubejs:lithium_spring',
            block: 'tfmg:lithium_block'
        }
    },
    magnesium: {
        id: 'magnesium',
        type: 'metal',
        formula: 'Mg',
        mp: 923,
        stiffness: 45,
        fluid: 'kubejs:molten_magnesium',
        items: {
            powder: 'kubejs:magnesium_powder',
            ingot: 'kubejs:magnesium_ingot',
            nugget: 'kubejs:magnesium_nugget',
            sheet: 'kubejs:magnesium_sheet',
            rod: 'kubejs:magnesium_rod',
            wire: 'kubejs:magnesium_wire',
            spring: 'kubejs:magnesium_spring',
            block: 'kubejs:magnesium_block'
        }
    },
    chromium: {
        id: 'chromium',
        type: 'metal',
        formula: 'Cr',
        mp: 2176,
        stiffness: 279,
        fluid: 'kubejs:molten_chromium',
        items: {
            powder: 'kubejs:chromium_powder',
            ingot: 'kubejs:chromium_ingot',
            nugget: 'kubejs:chromium_nugget',
            sheet: 'kubejs:chromium_sheet',
            rod: 'kubejs:chromium_rod',
            wire: 'kubejs:chromium_wire',
            spring: 'kubejs:chromium_spring',
            block: 'kubejs:chromium_block'
        }
    },
    molybdenum: {
        id: 'molybdenum',
        type: 'metal',
        formula: 'Mo',
        mp: 2896,
        stiffness: 329,
        fluid: 'kubejs:molten_molybdenum',
        items: {
            powder: 'kubejs:molybdenum_powder',
            ingot: 'kubejs:molybdenum_ingot',
            nugget: 'kubejs:molybdenum_nugget',
            sheet: 'kubejs:molybdenum_sheet',
            rod: 'kubejs:molybdenum_rod',
            wire: 'kubejs:molybdenum_wire',
            spring: 'kubejs:molybdenum_spring',
            block: 'kubejs:molybdenum_block'
        }
    },
    titanium: {
        id: 'titanium',
        type: 'metal',
        formula: 'Ti',
        mp: 1961,
        stiffness: 127,
        fluid: 'kubejs:molten_titanium',
        items: {
            powder: 'kubejs:titanium_powder',
            ingot: 'kubejs:titanium_ingot',
            nugget: 'kubejs:titanium_nugget',
            sheet: 'kubejs:titanium_sheet',
            rod: 'kubejs:titanium_rod',
            wire: 'kubejs:titanium_wire',
            spring: 'kubejs:titanium_spring',
            block: 'kubejs:titanium_block'
        }
    },
    platinum: {
        id: 'platinum',
        type: 'metal',
        formula: 'Pt',
        mp: 2041,
        stiffness: 168,
        fluid: 'kubejs:molten_platinum',
        items: {
            powder: 'kubejs:platinum_powder',
            ingot: 'kubejs:platinum_ingot',
            nugget: 'kubejs:platinum_nugget',
            sheet: 'kubejs:platinum_sheet',
            rod: 'kubejs:platinum_rod',
            wire: 'kubejs:platinum_wire',
            spring: 'kubejs:platinum_spring',
            block: 'kubejs:platinum_block'
        }
    },
    nickel: {
        id: 'nickel',
        type: 'metal',
        formula: 'Ni',
        mp: 1728,
        stiffness: 205,
        fluid: 'kubejs:molten_nickel',
        items: {
            powder: 'kubejs:nickel_powder',
            ingot: 'tfmg:nickel_ingot',
            nugget: 'tfmg:nickel_nugget',
            sheet: 'tfmg:nickel_sheet',
            rod: 'kubejs:nickel_rod',
            wire: 'kubejs:nickel_wire',
            spring: 'kubejs:nickel_spring',
            block: 'tfmg:nickel_block'
        }
    },
    silver: {
        id: 'silver',
        type: 'metal',
        formula: 'Ag',
        mp: 1235,
        stiffness: 83,
        fluid: 'kubejs:molten_silver',
        items: {
            powder: 'kubejs:silver_powder',
            ingot: 'kubejs:silver_ingot',
            nugget: 'kubejs:silver_nugget',
            sheet: 'kubejs:silver_sheet',
            rod: 'kubejs:silver_rod',
            wire: 'kubejs:silver_wire',
            spring: 'kubejs:silver_spring',
            block: 'kubejs:silver_block'
        }
    },
    steel: {
        id: 'steel',
        type: 'metal',
        formula: 'Fe',
        mp: 1807,
        stiffness: 223,
        properties: {
            tensileStrengthMPa: 680,
            elongationPercent: 13,
            densityGramsPerCm3: 7.80,
            liquidusCelsius: 1460
        },
        fluid: 'kubejs:molten_steel',
        items: {
            powder: 'kubejs:steel_powder',
            ingot: 'tfmg:steel_ingot',
            nugget: 'tfmg:steel_nugget',
            sheet: 'tfmg:heavy_plate',
            rod: 'kubejs:steel_rod',
            wire: 'kubejs:steel_wire',
            spring: 'kubejs:steel_spring',
            block: 'tfmg:steel_block'
        }
    },
    tin: {
        id: 'tin',
        type: 'metal',
        formula: 'Sn',
        mp: 505,
        stiffness: 50,
        fluid: 'kubejs:molten_tin',
        items: {
            powder: 'kubejs:tin_powder',
            ingot: 'kubejs:tin_ingot',
            nugget: 'kubejs:tin_nugget',
            sheet: 'kubejs:tin_sheet',
            rod: 'kubejs:tin_rod',
            wire: 'kubejs:tin_wire',
            spring: 'kubejs:tin_spring',
            block: 'kubejs:tin_block'
        }
    },
    vanadium: {
        id: 'vanadium',
        type: 'metal',
        formula: 'V',
        mp: 2183,
        stiffness: 128,
        fluid: 'kubejs:molten_vanadium',
        items: {
            powder: 'kubejs:vanadium_powder',
            ingot: 'kubejs:vanadium_ingot',
            nugget: 'kubejs:vanadium_nugget',
            sheet: 'kubejs:vanadium_sheet',
            rod: 'kubejs:vanadium_rod',
            wire: 'kubejs:vanadium_wire',
            spring: 'kubejs:vanadium_spring',
            block: 'kubejs:vanadium_block'
        }
    },
    zinc: {
        id: 'zinc',
        type: 'metal',
        formula: 'Zn',
        mp: 693,
        stiffness: 108,
        fluid: 'kubejs:molten_zinc',
        items: {
            powder: 'kubejs:zinc_powder',
            ingot: 'create:zinc_ingot',
            nugget: 'create:zinc_nugget',
            sheet: 'createaddition:zinc_sheet',
            rod: 'kubejs:zinc_rod',
            wire: 'kubejs:zinc_wire',
            spring: 'kubejs:zinc_spring',
            block: 'create:zinc_block'
        }
    },

// Non-Metal
    diamond: {
        id: 'diamond',
        type: 'non-metal',
        formula: 'C',
        mp: 3820,
        stiffness: 1089,
        fluid: null,
        items: {
            powder: 'kubejs:diamond_powder',
            ingot: 'minecraft:diamond',
            block: 'minecraft:diamond_block'
        }
    },

// Metalloids
    silicon: {
        id: 'silicon',
        type: 'metalloid',
        formula: 'Si',
        mp: 1687,
        stiffness: 132,
        fluid: 'kubejs:liquid_silicon',
        items: {
            powder: 'kubejs:silicon_powder',
            ingot: 'tfmg:silicon_ingot'
        }
    },

// Polymer
    polyethylene: {
        id: 'polyethylene',
        type: 'polymer',
        formula: '(C₂H₄)ₙ',
        mp: 395,
        stiffness: 0.5,
        fluid: 'kubejs:molten_polyethylene',
        items: {
            powder: 'kubejs:polyethylene_powder',
            ingot: 'kubejs:polyethylene',
            sheet: 'kubejs:polyethylene_sheet',
            block: 'kubejs:polyethylene_block'
        }
    },
    polypropylene: {
        id: 'polypropylene',
        type: 'polymer',
        formula: '(C₃H₆)ₙ',
        mp: 415,
        stiffness: 1.2,
        fluid: 'kubejs:molten_polypropylene',
        items: {
            powder: 'kubejs:polypropylene_powder',
            ingot: 'kubejs:polypropylene',
            sheet: 'kubejs:polypropylene_sheet',
            block: 'kubejs:polypropylene_block'
        }
    },
    polyvinyl_chloride: {
        id: 'polyvinyl_chloride',
        type: 'polymer',
        formula: '(C₂H₃Cl)ₙ',
        mp: 330,
        stiffness: 3.0,
        fluid: 'kubejs:molten_polyvinyl_chloride',
        items: {
            powder: 'kubejs:polyvinyl_chloride_powder',
            ingot: 'kubejs:polyvinyl_chloride',
            sheet: 'kubejs:polyvinyl_chloride_sheet',
            block: 'kubejs:polyvinyl_chloride_block'
        }
    },
    polybenzimidazole: {
        id: 'polybenzimidazole',
        type: 'polymer',
        formula: '(C₂₀H₁₂N₄)ₙ',
        mp: 700,
        stiffness: 7.0,
        fluid: 'kubejs:molten_polybenzimidazole',
        items: {
            powder: 'kubejs:polybenzimidazole_powder',
            ingot: 'kubejs:polybenzimidazole',
            sheet: 'kubejs:polybenzimidazole_sheet'
        }
    }
}

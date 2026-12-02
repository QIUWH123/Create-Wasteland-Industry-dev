// priority: 9780

const materialStatsReference = global.materialTypes.copper.properties
const MATERIAL_STATS_ROOM_TEMPERATURE = 20
const COPPER_INGOT_TIME = 272
const materialFormTimeFactors = {
    block: 5,
    ingot: 1,
    sheet: 1,
    nugget: 1 / 5,
    rod: 1 / 3,
    wire: 1 / 3,
    spring: 1 / 3,
    powder: 0.75
}

global.armorSlots = {
    helmet: { durability: 11, defenseStart: 0, defenseEnd: 4 },
    chestplate: { durability: 16, defenseStart: 4, defenseEnd: 14 },
    leggings: { durability: 15, defenseStart: 14, defenseEnd: 22 },
    boots: { durability: 13, defenseStart: 22, defenseEnd: 26 }
}

function strengthRatio(properties) {
    return properties.tensileStrengthMPa / materialStatsReference.tensileStrengthMPa
}

function ductilityRatio(properties) {
    return Math.max(0.25, Math.min(1.5, properties.elongationPercent / materialStatsReference.elongationPercent))
}

function liquidusRiseRatio(properties) {
    return (
        (properties.liquidusCelsius - MATERIAL_STATS_ROOM_TEMPERATURE) /
        (materialStatsReference.liquidusCelsius - MATERIAL_STATS_ROOM_TEMPERATURE)
    )
}

global.materialStats = {
    tool(materialId) {
        const properties = global.materialTypes[materialId].properties
        const strength = strengthRatio(properties)
        return {
            uses: Math.max(1, Math.round(381 * Math.pow(strength, 1.4) * Math.pow(ductilityRatio(properties), 0.25))),
            speed: Math.max(1, Math.round(5 + 4 * Math.log2(strength)))
        }
    },

// Calibrate Metal Armor To The Steel Set

    armor(materialId) {
        const steel = global.materialTypes.steel.properties
        const properties = global.materialTypes[materialId].properties
        const strength = properties.tensileStrengthMPa / steel.tensileStrengthMPa
        const ductility = properties.elongationPercent / steel.elongationPercent
        const impactScore = strength * Math.sqrt(ductility)
        return {
            durability: Math.round(78 * Math.pow(strength, 0.8) * Math.pow(ductility, 0.16)),
            protection: Math.round(26 * Math.sqrt(strength) * Math.pow(ductility, 0.13)),
            toughness: Math.max(0, Math.round(2.5 * impactScore - 0.5)),
            knockbackResistance: Math.max(0, Math.round(3 * impactScore - 0.5) / 20)
        }
    },

    armorPiece(profile, part) {
        const slot = global.armorSlots[part]
        const protectionPerWeight = profile.protection / global.armorSlots.boots.defenseEnd
        return {
            durability: Math.floor(slot.durability * profile.durability),
            defense: Math.round(slot.defenseEnd * protectionPerWeight) - Math.round(slot.defenseStart * protectionPerWeight)
        }
    },

    block(materialId, form) {
        const properties = global.materialTypes[materialId].properties
        const strength = Math.sqrt(strengthRatio(properties))
        const hardnessFactor = form === 'casing' ? 1.2 : 1
        const resistanceFactor = form === 'casing' ? 2 : 1
        return {
            hardness: Math.round(3 * strength * hardnessFactor * 10) / 10,
            resistance: Math.round(6 * strength * Math.pow(ductilityRatio(properties), 0.25) * resistanceFactor * 10) / 10
        }
    },

// Scale Storage Blocks Against Copper And Keep Iron As The Upper Harvest Tier

    storageBlock(stiffness) {
        const relativeStiffness = stiffness / global.materialTypes.copper.stiffness
        let miningTier = 'wooden'
        if (stiffness >= global.materialTypes.iron.stiffness) miningTier = 'iron'
        else if (stiffness >= 40) miningTier = 'stone'

        return {
            hardness: Math.max(0.1, Math.round(30 * Math.pow(relativeStiffness, 0.25)) / 10),
            resistance: Math.max(0.1, Math.round(60 * Math.sqrt(relativeStiffness)) / 10),
            miningTier: miningTier
        }
    },

    meltingTime(material, form) {
        const properties = material.properties
        const density = properties.densityGramsPerCm3 / materialStatsReference.densityGramsPerCm3
        const ingotTime = COPPER_INGOT_TIME * (Math.sqrt(density) * liquidusRiseRatio(properties))
        return this.formTime(ingotTime, form)
    },

    castingTime(material, form) {
        const properties = material.properties
        const density = properties.densityGramsPerCm3 / materialStatsReference.densityGramsPerCm3
        const ingotTime = COPPER_INGOT_TIME * Math.sqrt(density * liquidusRiseRatio(properties))
        return this.formTime(ingotTime, form)
    },

    formTime(ingotTime, form) {
        const ticks = ingotTime * materialFormTimeFactors[form]
        if (!Number.isFinite(ticks)) throw new Error(`Invalid processing time for material form '${form}'`)
        return Math.max(5, Math.round(ticks / 5) * 5)
    }
}

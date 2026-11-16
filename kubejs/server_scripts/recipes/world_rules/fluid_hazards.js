// priority: 9098

// Fluid Hazard Settings

CwiEvents.hazards(event => {
    const hazardId = id => id.replace(':', '/')
    const hasFluid = id => Fluid.exists(id)

    const molten = [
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
    molten.filter(hasFluid).forEach(fluid => {
        const id = `cwi:world/molten/${hazardId(fluid)}`
        event.hazard(id)
            .damage(7)
            .interval(10)
            .damageType('minecraft:lava')
            .fireTicks(60)
            .effects([{ id: 'minecraft:slowness', duration: 10, amplifier: 6 }])
        event.fluid(fluid).hazard(id)
    })
    const acids = [
        ['kubejs:redstone_acid', 3],
        ['kubejs:concentrated_sulfuric_acid', 5],
        ['kubejs:nitric_acid', 4],
        ['kubejs:muriatic_acid', 4.5],
        ['kubejs:acetic_acid', 2],
        ['kubejs:propionic_acid', 1],
        ['kubejs:lactic_acid', 2],
        ['kubejs:wood_vinegar', 0.5],
        ['kubejs:humic_acid_slurry', 0.5],
        ['kubejs:sulfuric_acid', 4]
    ]
    acids
        .filter(([fluid]) => hasFluid(fluid))
        .forEach(([fluid, damage]) => {
            const id = `cwi:world/acid/${hazardId(fluid)}`
            event.hazard(id)
                .damage(damage)
                .interval(10)
                .damageType('minecraft:magic')
            event.fluid(fluid).hazard(id)
        })
})

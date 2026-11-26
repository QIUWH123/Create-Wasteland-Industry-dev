// priority: 8600

// Steel Refining Abstracts Air Or Oxygen Blowing, Limestone Flux And A Final Silicon Trim Into One Batch; Off Gas Is Vented
ServerEvents.recipes(event => {
    event.recipes.cwi
        .blast_furnace_processing([Fluid(molten('silicon', 90))], ['minecraft:quartz'])
        .processingTime(300)
        .superheated()
        .id('cwi:industrial_blasting/quartz_to_silicon_superheated')

    event.recipes.cwi
        .blast_furnace_processing([Fluid(molten('silicon', 90))], ['kubejs:quartz_powder'])
        .processingTime(200)
        .superheated()
        .id('cwi:industrial_blasting/quartz_powder_to_silicon_superheated')

    event.recipes.cwi
        .blast_furnace_processing(
            [Fluid('180x kubejs:molten_pig_iron'), Fluid('200x kubejs:molten_slag')],
            ['kubejs:magnetite', 'kubejs:limestone_powder', 'tfmg:coal_coke_dust']
        )
        .processingTime(500)
        .superheated()
        .id('cwi:industrial_blasting/magnetite_to_pig_iron_superheated')

    event.recipes.cwi
        .blast_furnace_processing(
            [Fluid('90x kubejs:molten_pig_iron'), Fluid('20x kubejs:molten_slag')],
            [powder('iron'), 'kubejs:limestone_powder', 'tfmg:coal_coke_dust']
        )
        .processingTime(300)
        .superheated()
        .id('cwi:industrial_blasting/iron_powder_to_pig_iron_superheated')

    event.recipes.cwi
        .blast_furnace_processing(
            [Fluid('90x kubejs:molten_pig_iron'), Fluid('20x kubejs:molten_slag')],
            [ingot('iron'), 'kubejs:limestone_powder', 'tfmg:coal_coke_dust']
        )
        .processingTime(300)
        .superheated()
        .id('cwi:industrial_blasting/iron_ingot_to_pig_iron_superheated')

    event.recipes.cwi
        .blast_furnace_processing(
            [Fluid('120x kubejs:molten_pig_iron'), Fluid('100x kubejs:molten_slag')],
            ['create:crushed_raw_iron', 'kubejs:limestone_powder', 'tfmg:coal_coke_dust']
        )
        .processingTime(300)
        .superheated()
        .id('cwi:industrial_blasting/crushed_iron_to_pig_iron_superheated')

    event.recipes.cwi
        .blast_furnace_processing(
            [Fluid('120x kubejs:molten_pig_iron'), Fluid('200x kubejs:molten_slag')],
            ['minecraft:raw_iron', 'kubejs:limestone_powder', 'tfmg:coal_coke_dust']
        )
        .processingTime(300)
        .superheated()
        .id('cwi:industrial_blasting/raw_iron_to_pig_iron_superheated')

    event.recipes.cwi
        .blast_furnace_processing(
            [Fluid('180x kubejs:molten_pig_iron'), Fluid('200x kubejs:molten_slag')],
            ['create:crimsite', 'kubejs:limestone_powder', 'tfmg:coal_coke_dust']
        )
        .processingTime(400)
        .superheated()
        .id('cwi:industrial_blasting/hematite_to_pig_iron_superheated')

    event.recipes.cwi
        .blast_furnace_processing(
            [Fluid(molten('steel', 810)), Fluid('180x kubejs:molten_slag')],
            [
                Fluid('900x kubejs:molten_pig_iron'),
                'kubejs:limestone_powder',
                Fluid('1500x kubejs:air'),
                Fluid(molten('silicon', 5))
            ]
        )
        .processingTime(600)
        .superheated()
        .id('cwi:industrial_blasting/pig_iron_to_steel_air_superheated')

    event.recipes.cwi
        .blast_furnace_processing(
            [Fluid(molten('steel', 1710)), Fluid('180x kubejs:molten_slag')],
            [
                Fluid('1800x kubejs:molten_pig_iron'),
                'kubejs:limestone_powder',
                Fluid('600x kubejs:oxygen'),
                Fluid(molten('silicon', 10))
            ]
        )
        .processingTime(400)
        .superheated()
        .id('cwi:industrial_blasting/pig_iron_to_steel_oxygen_superheated')
})

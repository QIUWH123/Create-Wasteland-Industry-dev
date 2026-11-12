// priority: 8400

ServerEvents.recipes(event => {
    event.recipes.cwi
        .mixing_vessel_mixing(['kubejs:sulfur_copper_catalyst'], ['2x kubejs:sulfur_powder', powder('copper')])
        .processingTime(20)
        .id('cwi:mixing_vessel/sulfur_copper_catalyst')

    event.recipes.cwi
        .mixing_vessel_mixing(['kubejs:chlorine_copper_catalyst'], [powder('copper'), Fluid('250x kubejs:chlorine')])
        .processingTime(20)
        .id('cwi:mixing_vessel/chlorine_copper_catalyst')

    event.recipes.cwi
        .mixing_vessel_mixing(['kubejs:nickel_catalyst'], ['2x kubejs:caustic_soda_powder', powder('nickel')])
        .processingTime(20)
        .id('cwi:mixing_vessel/nickel_catalyst_from_powder')

    event.recipes.cwi
        .mixing_vessel_mixing(['kubejs:nickel_catalyst'], [powder('nickel'), Fluid('250x kubejs:caustic_soda')])
        .processingTime(20)
        .id('cwi:mixing_vessel/nickel_catalyst_from_fluid')

    event.recipes.cwi
        .mixing_vessel_mixing(
            [Fluid('125x kubejs:caustic_soda')],
            ['kubejs:caustic_soda_powder', Fluid('125x kubejs:distilled_water')]
        )
        .processingTime(20)
        .id('cwi:mixing_vessel/caustic_soda_fluid')

    event.recipes.cwi
        .mixing_vessel_mixing(
            [Fluid('125x kubejs:salt_solution')],
            ['ratatouille:salt', Fluid('125x kubejs:distilled_water')]
        )
        .processingTime(20)
        .id('cwi:mixing_vessel/salt_solution_fluid')

    event.recipes.cwi
        .mixing_vessel_mixing([Fluid('125x kubejs:raw_brine')], ['kubejs:halite_powder', Fluid('125x minecraft:water')])
        .processingTime(20)
        .id('cwi:mixing_vessel/raw_brine_fluid_from_water')

    event.recipes.cwi
        .mixing_vessel_mixing(
            [Fluid('125x kubejs:raw_brine')],
            ['kubejs:halite_powder', Fluid('125x kubejs:distilled_water')]
        )
        .processingTime(20)
        .id('cwi:mixing_vessel/raw_brine_fluid_from_distilled_water')

    event.recipes.cwi
        .mixing_vessel_mixing(
            [Fluid('125x kubejs:nitrate_solution')],
            ['tfmg:nitrate_dust', Fluid('125x kubejs:distilled_water')]
        )
        .processingTime(20)
        .id('cwi:mixing_vessel/nitrate_solution_fluid')

    event.recipes.cwi
        .mixing_vessel_mixing(
            [Fluid('250x createaddition:bioethanol')],
            ['minecraft:sugar', 'createaddition:biomass', Fluid('250x kubejs:distilled_water')]
        )
        .processingTime(20)
        .id('cwi:mixing_vessel/bioethanol_sugar')

    event.recipes.cwi
        .mixing_vessel_mixing(
            [Fluid('250x createaddition:bioethanol')],
            ['createaddition:biomass', Fluid('125x kubejs:distilled_water'), Fluid('125x kubejs:syrup')]
        )
        .processingTime(20)
        .id('cwi:mixing_vessel/bioethanol_syrup')

    event.recipes.cwi
        .mixing_vessel_mixing(
            [Fluid('100x createdieselgenerators:biodiesel')],
            [Fluid('50x createdieselgenerators:ethanol'), Fluid('50x createdieselgenerators:plant_oil')]
        )
        .processingTime(20)
        .id('cwi:mixing_vessel/biodiesel_fluid')
})

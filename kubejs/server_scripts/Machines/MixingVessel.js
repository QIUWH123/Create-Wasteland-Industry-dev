ServerEvents.recipes(event => {
    event.recipes.cwi.mixing_vessel_mixing(
        ['kubejs:sulfur_copper_catalyst'],
        ['2x kubejs:sulfur_powder', powder('copper')]
    ).processingTime(20).id('cwi:mixing_vessel/sulfur_copper_catalyst')

    event.recipes.cwi.mixing_vessel_mixing(
        ['kubejs:chlorine_copper_catalyst'],
        [powder('copper'), Fluid('250x kubejs:chlorine')]
    ).processingTime(20).id('cwi:mixing_vessel/chlorine_copper_catalyst')

    event.recipes.cwi.mixing_vessel_mixing(
        ['kubejs:nickel_catalyst'],
        ['2x kubejs:caustic_soda_powder', powder('nickel')]
    ).processingTime(20).id('cwi:mixing_vessel/nickel_catalyst_from_powder')

    event.recipes.cwi.mixing_vessel_mixing(
        ['kubejs:nickel_catalyst'],
        [powder('nickel'), Fluid('250x kubejs:caustic_soda')]
    ).processingTime(20).id('cwi:mixing_vessel/nickel_catalyst_from_fluid')

    event.recipes.cwi.mixing_vessel_mixing(
        [Fluid('125x kubejs:caustic_soda')],
        ['kubejs:caustic_soda_powder', Fluid('125x kubejs:distilled_water')]
    ).processingTime(20).id('cwi:mixing_vessel/caustic_soda_fluid')

    event.recipes.cwi.mixing_vessel_mixing(
        [Fluid('125x kubejs:salt_solution')],
        ['ratatouille:salt', Fluid('125x kubejs:distilled_water')]
    ).processingTime(20).id('cwi:mixing_vessel/salt_solution_fluid')

    event.recipes.cwi.mixing_vessel_mixing(
        [Fluid('125x kubejs:raw_brine')],
        ['kubejs:halite_powder', Fluid('125x minecraft:water')]
    ).processingTime(20).id('cwi:mixing_vessel/raw_brine_fluid_from_water')

    event.recipes.cwi.mixing_vessel_mixing(
        [Fluid('125x kubejs:raw_brine')],
        ['kubejs:halite_powder', Fluid('125x kubejs:distilled_water')]
    ).processingTime(20).id('cwi:mixing_vessel/raw_brine_fluid_from_distilled_water')

    event.recipes.cwi.mixing_vessel_mixing(
        [Fluid('125x kubejs:nitrate_solution')],
        ['tfmg:nitrate_dust', Fluid('125x kubejs:distilled_water')]
    ).processingTime(20).id('cwi:mixing_vessel/nitrate_solution_fluid')

    event.recipes.cwi.mixing_vessel_mixing(
        [Fluid('250x createaddition:bioethanol')],
        ['minecraft:sugar', 'createaddition:biomass', Fluid('250x kubejs:distilled_water')]
    ).processingTime(20).id('cwi:mixing_vessel/bioethanol_sugar')

    event.recipes.cwi.mixing_vessel_mixing(
        [Fluid('250x createaddition:bioethanol')],
        ['createaddition:biomass', Fluid('125x kubejs:distilled_water'), Fluid('125x kubejs:syrup')]
    ).processingTime(20).id('cwi:mixing_vessel/bioethanol_syrup')

    event.recipes.cwi.mixing_vessel_mixing(
        [Fluid('100x createdieselgenerators:biodiesel')],
        [Fluid('50x createdieselgenerators:ethanol'), Fluid('50x createdieselgenerators:plant_oil')]
    ).processingTime(20).id('cwi:mixing_vessel/biodiesel_fluid')

  event.recipes.cwi.mixing_vessel_mixing(
    Item('3x minecraft:string'),
    [Item('minecraft:rabbit_hide'), Item('minecraft:flint').catalyst()]
  ).processingTime('1m').minimumRpm(64).priority(10)
    .id('cwi:example/vessel_test/priority_preferred')

  event.recipes.cwi.mixing_vessel_mixing(
    Item('minecraft:clay_ball'), Item('minecraft:egg')
  ).processingTime('5s').minimumRpm(64)
    .outputPool([
      Item('2x minecraft:gravel').withWeight(3),
      Item('minecraft:cobblestone').withWeight(1)
    ]).showOutputs()
    .outputPool([Item('minecraft:redstone'), Item('minecraft:glowstone_dust')])
    .id('cwi:example/vessel_test/pools')

  event.recipes.cwi.mixing_vessel_mixing(
    [Item('minecraft:clay_ball'), Item('minecraft:redstone').perTick(10, 'recipe')],
    [Item('minecraft:melon_seeds'), Fluid('minecraft:water', 5).perTick(2, 'recipe')]
  ).processingTime(100).minimumRpm(64)
    .id('cwi:example/vessel_test/recipe_clock')

  event.recipes.cwi.mixing_vessel_mixing(
    [Item('minecraft:clay_ball'), Item('minecraft:iron_nugget').perTick(2)],
    [Item('minecraft:pumpkin_seeds'), Fluid('minecraft:water', 5).perTick(2)]
  ).processingTime(100).minimumRpm(64)
    .id('cwi:example/vessel_test/working_clock')
})

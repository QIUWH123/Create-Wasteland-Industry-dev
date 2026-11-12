// priority: 9693

ServerEvents.recipes(event => {
    const hasFluid = Platform.isLoaded('fluid')

// Item Application
    event.recipes.create.item_application(
        ['create:andesite_casing'],
        ['createdieselgenerators:chip_wood_block', sheet('andesite_alloy')]
    )
    event.recipes.create.item_application(
        ['kubejs:sealed_wood'],
        ['createdieselgenerators:chip_wood_block', Ingredient.of('#cwi:rubbers')]
    )
    event.recipes.create.item_application(['create:copper_casing'], ['kubejs:sealed_wood', sheet('copper')])
    event.recipes.create.item_application(['create:brass_casing'], ['kubejs:quality_sealed_wood', sheet('brass')])
    event.recipes.create.item_application(
        ['kubejs:industrial_casing'],
        ['create:brass_casing', sheet('industrial_iron')]
    )
    event.recipes.create.item_application(['tfmg:steel_casing'], ['kubejs:harden_wood', sheet('steel')])
    event.recipes.create.item_application(
        ['create:mechanical_arm'],
        ['kubejs:mechanical_arm_base', 'kubejs:robot_hand']
    )
    if (hasFluid)
        event.recipes.create.item_application(['fluid:pipette'], ['kubejs:mechanical_arm_base', 'kubejs:robot_pipette'])
    event.recipes.create.item_application(
        ['createdieselgenerators:chemical_turret'],
        ['kubejs:mechanical_arm_base', Ingredient.of('#cwi:chemical_sprayer')]
    )
})

// priority: 5

function addStoragePair(event, bigItem, smallItem, count) {
    const smallStack = count + 'x ' + smallItem
    event.shapeless(Item.of(bigItem), [smallStack])
    event.shapeless(Item.of(smallStack), [bigItem])
}

function slabPair(event, type, block, slab) {
    event.shaped(`6x ${slab}`, ['AAA'], { A: block })
    if (type == 'stone') event.stonecutting(`2x ${slab}`, block)
    if (type == 'wood') event.recipes.create.cutting(`2x ${slab}`, block)
}

ServerEvents.recipes(event => {

    const hasFluid = Platform.isLoaded('fluid')
    const hasGeodePlus = Platform.isLoaded('geode_plus')

    // Deploying
    event.recipes.create.deploying('create:schedule', ['minecraft:paper', 'create:sturdy_sheet'])
    event.recipes.create.deploying('vintageimprovements:recipe_card', ['minecraft:paper', Ingredient.of('#cwi:leathers')])

    // Curving
    event.recipes.vintageimprovements.curving(['kubejs:clay_ingot_mold'], 'kubejs:clay_disk').itemAsHead(ingot('iron'))
    event.recipes.vintageimprovements.curving(['kubejs:clay_nugget_mold'], 'kubejs:clay_disk').itemAsHead(nugget('iron'))
    event.recipes.vintageimprovements.curving(['kubejs:clay_sheet_mold'], 'kubejs:clay_disk').itemAsHead(sheet('iron'))
    event.recipes.vintageimprovements.curving(['kubejs:clay_rod_mold'], 'kubejs:clay_disk').itemAsHead(rod('iron'))

    // Turning
    event.recipes.vintageimprovements.turning('vintageimprovements:w_shaped_curving_head', block('industrial_iron'))
    event.recipes.vintageimprovements.turning('vintageimprovements:v_shaped_curving_head', block('industrial_iron'))
    event.recipes.vintageimprovements.turning('vintageimprovements:concave_curving_head', block('industrial_iron'))
    event.recipes.vintageimprovements.turning('vintageimprovements:convex_curving_head', block('industrial_iron'))
    event.recipes.vintageimprovements.turning('createdieselgenerators:engine_piston', ingot('industrial_iron'))
    event.recipes.vintageimprovements.turning('kubejs:industrial_iron_blade', ingot('industrial_iron'))
    event.recipes.vintageimprovements.turning('kubejs:industrial_iron_drill_head', ingot('industrial_iron'))
    event.recipes.vintageimprovements.turning('createmetallurgy:sturdy_whisk', 'create:sturdy_sheet')
    event.recipes.vintageimprovements.turning('create:whisk', ingot('iron'))
    event.recipes.vintageimprovements.turning('create:propeller', ingot('iron'))
    event.recipes.vintageimprovements.turning('kubejs:andesite_bearing', ingot('andesite_alloy'))
    event.recipes.vintageimprovements.turning('kubejs:fireproof_brick_ingot_mold', 'kubejs:fireproof_brick_disk')
    event.recipes.vintageimprovements.turning('kubejs:fireproof_brick_nugget_mold', 'kubejs:fireproof_brick_disk')
    event.recipes.vintageimprovements.turning('kubejs:fireproof_brick_sheet_mold', 'kubejs:fireproof_brick_disk')
    event.recipes.vintageimprovements.turning('kubejs:fireproof_brick_rod_mold', 'kubejs:fireproof_brick_disk')
    event.recipes.vintageimprovements.turning('kubejs:terracotta_ingot_mold', 'kubejs:terracotta_disk')
    event.recipes.vintageimprovements.turning('kubejs:terracotta_nugget_mold', 'kubejs:terracotta_disk')
    event.recipes.vintageimprovements.turning('kubejs:terracotta_sheet_mold', 'kubejs:terracotta_disk')
    event.recipes.vintageimprovements.turning('kubejs:terracotta_rod_mold', 'kubejs:terracotta_disk')

    // Cutting
    event.recipes.createdieselgenerators.wire_cutting('2x minecraft:stick', 'minecraft:dead_bush')
    event.recipes.createdieselgenerators.wire_cutting(CreateItem.of(Item.of('2x createdieselgenerators:wood_chip'), 0.75), 'stick')

    // Chiseling
    event.recipes.createdieselgenerators.hammering('kubejs:brass_circuit_board', sheet('brass'))
    event.recipes.createdieselgenerators.hammering('minecraft:glass_pane', 'minecraft:glass')

    // Pressing
    event.recipes.create.pressing('2x kubejs:broken_burnt_log', 'kubejs:burnt_log')
    event.recipes.create.pressing('2x kubejs:stripped_broken_burnt_log', 'kubejs:stripped_burnt_log')
    event.recipes.create.pressing('2x kubejs:broken_ash_log', 'kubejs:ash_log')
    event.recipes.create.pressing('2x kubejs:stripped_broken_ash_log', 'kubejs:stripped_ash_log')

    // Item Application
    event.recipes.create.item_application(['create:andesite_casing'], ['createdieselgenerators:chip_wood_block', sheet('andesite_alloy')])
    event.recipes.create.item_application(['kubejs:sealed_wood'], ['createdieselgenerators:chip_wood_block', Ingredient.of('#cwi:rubbers')])
    event.recipes.create.item_application(['create:copper_casing'], ['kubejs:sealed_wood', sheet('copper')])
    event.recipes.create.item_application(['create:brass_casing'], ['kubejs:quality_sealed_wood', sheet('brass')])
    event.recipes.create.item_application(['kubejs:industrial_casing'], ['create:brass_casing', sheet('industrial_iron')])
    event.recipes.create.item_application(['tfmg:steel_casing'], ['kubejs:harden_wood', sheet('steel')])
    event.recipes.create.item_application(['create:mechanical_arm'], ['kubejs:mechanical_arm_base', 'kubejs:robot_hand'])
    if (hasFluid) event.recipes.create.item_application(['fluid:pipette'], ['kubejs:mechanical_arm_base', 'kubejs:robot_pipette'])
    event.recipes.create.item_application(['createdieselgenerators:chemical_turret'], ['kubejs:mechanical_arm_base', Ingredient.of('#cwi:chemical_sprayer')])

    // Sandpaper Polishing
    event.recipes.create.sandpaper_polishing('kubejs:polished_sealed_wood', 'kubejs:sealed_wood')
    if (hasGeodePlus) event.recipes.create.sandpaper_polishing('minecraft:quartz_block', 'geode_plus:nether_quartz_crystal_block')

    // Liquid Burning
    event.recipes.createaddition.liquid_burning('1x kubejs:gasoline', 48, true).id('createaddition:kjs/9gtjxwxf7vjdfkn1rfjqdiex2')
    event.recipes.createaddition.liquid_burning('1x kubejs:diesel', 32, true).id('createaddition:kjs/13vvbuh0xwaudz8bndd6im70f')
    event.recipes.createaddition.liquid_burning('1x kubejs:kerosene', 32, false).id('createaddition:kjs/3dgbz6m9b14goerwaj9r5tuib')
    event.recipes.createaddition.liquid_burning('1x kubejs:methane', 16, false).id('createaddition:kjs/5eddm1fsvcrvm36commt0aiqm')
    event.recipes.createaddition.liquid_burning('1x createdieselgenerators:plant_oil', 4, false).id('createaddition:kjs/7n1zff564wb322l0nsgz11blt')

    // Conversion
    addStoragePair(event, 'kubejs:industrial_rubber_block', 'tfmg:rubber_sheet', 9)
    addStoragePair(event, 'kubejs:rubber_block', 'kubejs:rubber', 9)
    addStoragePair(event, 'kubejs:raw_tin_block', 'kubejs:raw_tin', 9)
    addStoragePair(event, 'kubejs:raw_silver_block', 'kubejs:raw_silver', 9)
    addStoragePair(event, 'createmetallurgy:refractory_mortar', 'createmetallurgy:refractory_mortar_ball', 4)

    // Slab
    slabPair(event, 'normal', 'kubejs:depleted_dirt', 'kubejs:depleted_dirt_slab')
    event.shaped('kubejs:depleted_dirt', ['A', 'A'], { A: 'kubejs:depleted_dirt_slab' })

    // Special Melting And Casting
    event.recipes.createmetallurgy.alloying(
        molten('andesite_alloy', 300),
        [
            'kubejs:andesite_powder', 'kubejs:andesite_powder', 'kubejs:andesite_powder', 'kubejs:andesite_powder',
            'kubejs:clay_powder', 'kubejs:clay_powder', 'kubejs:clay_powder', 'kubejs:clay_powder'
        ]
    ).processingTime(360).superheated()

    event.recipes.createmetallurgy.alloying(
        molten('andesite_alloy', 300),
        [
            'kubejs:andesite_powder', 'kubejs:andesite_powder', 'kubejs:andesite_powder', 'kubejs:andesite_powder',
            'minecraft:clay_ball', 'minecraft:clay_ball', 'minecraft:clay_ball', 'minecraft:clay_ball'
        ]
    ).processingTime(360).superheated()

    event.recipes.createmetallurgy.alloying(
        molten('andesite_alloy', 350),
        [
            'kubejs:andesite_gravel',
            'kubejs:clay_powder', 'kubejs:clay_powder', 'kubejs:clay_powder', 'kubejs:clay_powder'
        ]
    ).processingTime(360).superheated()

    event.recipes.createmetallurgy.alloying(
        molten('andesite_alloy', 350),
        [
            'kubejs:andesite_gravel',
            'minecraft:clay_ball', 'minecraft:clay_ball', 'minecraft:clay_ball', 'minecraft:clay_ball'
        ]
    ).processingTime(360).superheated()

    event.recipes.createmetallurgy.alloying(
        molten('andesite_alloy', 400),
        [
            'kubejs:cobbled_andesite',
            'kubejs:clay_powder', 'kubejs:clay_powder', 'kubejs:clay_powder', 'kubejs:clay_powder'
        ]
    ).processingTime(360).superheated()

    event.recipes.createmetallurgy.alloying(
        molten('andesite_alloy', 400),
        [
            'kubejs:cobbled_andesite',
            'minecraft:clay_ball', 'minecraft:clay_ball', 'minecraft:clay_ball', 'minecraft:clay_ball'
        ]
    ).processingTime(360).superheated()

    event.recipes.createmetallurgy.alloying(
        molten('andesite_alloy', 400),
        [
            'minecraft:andesite',
            'kubejs:clay_powder', 'kubejs:clay_powder', 'kubejs:clay_powder', 'kubejs:clay_powder'
        ]
    ).processingTime(360).superheated()

    event.recipes.createmetallurgy.alloying(
        molten('andesite_alloy', 400),
        [
            'minecraft:andesite',
            'minecraft:clay_ball', 'minecraft:clay_ball', 'minecraft:clay_ball', 'minecraft:clay_ball'
        ]
    ).processingTime(360).superheated()

    event.recipes.createmetallurgy.casting_in_basin('minecraft:slime_block', ['1000x kubejs:molten_slime']).processingTime(43).set('mold_consumed', false)
    event.recipes.createmetallurgy.casting_in_basin('tfmg:slag_block', ['1000x kubejs:molten_slag']).processingTime(1482).set('mold_consumed', false)

    // Alloying Recipes
    event.recipes.createmetallurgy.alloying(molten('electrum', 40), [molten('gold', 30), molten('silver', 10)]).processingTime(4)
    event.recipes.createmetallurgy.alloying(molten('constantan', 40), [molten('copper', 30), molten('nickel', 10)]).processingTime(4)
    event.recipes.createmetallurgy.alloying(molten('bronze', 50), [molten('copper', 40), molten('tin', 10)]).processingTime(5)
    event.recipes.createmetallurgy.alloying(molten('brass', 20), [molten('copper', 10), molten('zinc', 10)]).processingTime(2)

    event.recipes.createmetallurgy.alloying(molten('electrum', 40), [molten('gold', 30), molten('silver', 10)]).processingTime(4).heated()
    event.recipes.createmetallurgy.alloying(molten('constantan', 40), [molten('copper', 30), molten('nickel', 10)]).processingTime(4).heated()
    event.recipes.createmetallurgy.alloying(molten('bronze', 50), [molten('copper', 40), molten('tin', 10)]).processingTime(5).heated()
    event.recipes.createmetallurgy.alloying(molten('brass', 20), [molten('copper', 10), molten('zinc', 10)]).processingTime(2).heated()

    event.recipes.createmetallurgy.alloying(molten('electrum', 40), [molten('gold', 30), molten('silver', 10)]).processingTime(4).superheated()
    event.recipes.createmetallurgy.alloying(molten('constantan', 40), [molten('copper', 30), molten('nickel', 10)]).processingTime(4).superheated()
    event.recipes.createmetallurgy.alloying(molten('bronze', 50), [molten('copper', 40), molten('tin', 10)]).processingTime(5).superheated()
    event.recipes.createmetallurgy.alloying(molten('brass', 20), [molten('copper', 10), molten('zinc', 10)]).processingTime(2).superheated()
})

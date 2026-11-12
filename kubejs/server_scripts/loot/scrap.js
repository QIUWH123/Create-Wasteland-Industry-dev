// priority: 8697

// Scrap Block Loot

LootJS.modifiers(event => {
// Blocks: Scrap Block (Multiple Modifiers)

    event.addBlockModifier('kubejs:scrap_block').removeLoot('kubejs:scrap_block')

    event.addBlockModifier('kubejs:scrap_block').matchCustomCondition(linearLootingChance(0.45)).addLoot('tfmg:screw')

    event.addBlockModifier('kubejs:scrap_block').matchCustomCondition(linearLootingChance(0.45)).addLoot('tfmg:screw')

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.3))
        .addLoot(sheet('rusted_iron'))

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.3))
        .addLoot(rod('rusted_iron'))

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.3))
        .addLoot(ingot('rusted_iron'))

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.3))
        .addLoot(wire('rusted_iron'))

    event.addBlockModifier('kubejs:scrap_block').matchCustomCondition(linearLootingChance(0.25)).addLoot('tfmg:rebar')

    event.addBlockModifier('kubejs:scrap_block').matchCustomCondition(linearLootingChance(0.25)).addLoot('tfmg:rebar')

    event.addBlockModifier('kubejs:scrap_block').matchCustomCondition(linearLootingChance(0.25)).addLoot('tfmg:rebar')

    event.addBlockModifier('kubejs:scrap_block').matchCustomCondition(linearLootingChance(0.5)).addLoot('kubejs:ash')

    event.addBlockModifier('kubejs:scrap_block').matchCustomCondition(linearLootingChance(0.5)).addLoot('kubejs:ash')

    event.addBlockModifier('kubejs:scrap_block').matchCustomCondition(linearLootingChance(0.5)).addLoot('kubejs:ash')

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.75))
        .addLoot('kubejs:rubber')

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.75))
        .addLoot('kubejs:rubber')

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.75))
        .addLoot('kubejs:rubber')

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.75))
        .addLoot('tfmg:synthetic_string')

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.75))
        .addLoot('tfmg:synthetic_string')

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.75))
        .addLoot('tfmg:synthetic_string')

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.45))
        .addLoot('tfmg:synthetic_leather')

    event
        .addBlockModifier('kubejs:scrap_block')
        .matchCustomCondition(linearLootingChance(0.45))
        .addLoot('tfmg:synthetic_leather')

// Repeated Block (Original Duplication)

    event.addBlockModifier('kubejs:small_scrap_block').removeLoot('kubejs:small_scrap_block')

    event
        .addBlockModifier('kubejs:small_scrap_block')
        .matchCustomCondition(linearLootingChance(0.3))
        .addLoot(sheet('rusted_iron'))

    event
        .addBlockModifier('kubejs:small_scrap_block')
        .matchCustomCondition(linearLootingChance(0.3))
        .addLoot(rod('rusted_iron'))

    event
        .addBlockModifier('kubejs:small_scrap_block')
        .matchCustomCondition(linearLootingChance(0.3))
        .addLoot(ingot('rusted_iron'))

    event
        .addBlockModifier('kubejs:small_scrap_block')
        .matchCustomCondition(linearLootingChance(0.3))
        .addLoot(wire('rusted_iron'))

    event
        .addBlockModifier('kubejs:small_scrap_block')
        .matchCustomCondition(linearLootingChance(0.25))
        .addLoot('tfmg:rebar')

    event
        .addBlockModifier('kubejs:small_scrap_block')
        .matchCustomCondition(linearLootingChance(0.25))
        .addLoot('tfmg:rebar')

    event
        .addBlockModifier('kubejs:small_scrap_block')
        .matchCustomCondition(linearLootingChance(0.25))
        .addLoot('tfmg:rebar')

    event
        .addBlockModifier('kubejs:small_scrap_block')
        .matchCustomCondition(linearLootingChance(0.5))
        .addLoot('kubejs:ash')

    event
        .addBlockModifier('kubejs:small_scrap_block')
        .matchCustomCondition(linearLootingChance(0.5))
        .addLoot('kubejs:ash')
})

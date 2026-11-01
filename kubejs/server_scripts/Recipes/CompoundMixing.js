ServerEvents.recipes(event => {

    event.shapeless(
        '3x kubejs:brass_powder',
        [
            '2x kubejs:copper_powder',
            '2x kubejs:zinc_powder'
        ]
    ).id('cwi:crafting_table/brass_powder_mixing_manual_only')

    event.recipes.create.mixing('2x kubejs:brass_powder', ['kubejs:copper_powder', 'kubejs:zinc_powder']).processingTime(50)

    event.shapeless(
        '3x kubejs:bronze_powder',
        [
            '3x kubejs:copper_powder',
            'kubejs:tin_powder'
        ]
    ).id('cwi:crafting_table/bronze_powder_mixing_manual_only')

    event.recipes.create.mixing('4x kubejs:bronze_powder', ['3x kubejs:copper_powder', 'kubejs:tin_powder']).processingTime(100)

    event.shapeless(
        '3x kubejs:constantan_powder',
        [
            '3x kubejs:copper_powder',
            'kubejs:nickel_powder'
        ]
    ).id('cwi:crafting_table/constantan_powder_mixing_manual_only')

    event.recipes.create.mixing('4x kubejs:constantan_powder', ['3x kubejs:copper_powder', 'kubejs:nickel_powder']).processingTime(100)

    event.shapeless(
        '3x kubejs:electrum_powder',
        [
            '3x kubejs:gold_powder',
            'kubejs:silver_powder'
        ]
    ).id('cwi:crafting_table/electrum_powder_mixing_manual_only')

    event.recipes.create.mixing('4x kubejs:electrum_powder', ['3x kubejs:gold_powder', 'kubejs:silver_powder']).processingTime(100)

})

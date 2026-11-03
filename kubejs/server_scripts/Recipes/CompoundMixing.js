ServerEvents.recipes(event => {

    event.shapeless(
        powder('brass', 3),
        [
            powder('copper', 2),
            powder('zinc', 2)
        ]
    ).id('cwi:crafting_table/brass_powder_mixing_manual_only')

    event.recipes.create.mixing(powder('brass', 2), [powder('copper'), powder('zinc')]).processingTime(50)

    event.shapeless(
        powder('bronze', 3),
        [
            powder('copper', 3),
            powder('tin')
        ]
    ).id('cwi:crafting_table/bronze_powder_mixing_manual_only')

    event.recipes.create.mixing(powder('bronze', 4), [powder('copper', 3), powder('tin')]).processingTime(100)

    event.shapeless(
        powder('constantan', 3),
        [
            powder('copper', 3),
            powder('nickel')
        ]
    ).id('cwi:crafting_table/constantan_powder_mixing_manual_only')

    event.recipes.create.mixing(powder('constantan', 4), [powder('copper', 3), powder('nickel')]).processingTime(100)

    event.shapeless(
        powder('electrum', 3),
        [
            powder('gold', 3),
            powder('silver')
        ]
    ).id('cwi:crafting_table/electrum_powder_mixing_manual_only')

    event.recipes.create.mixing(powder('electrum', 4), [powder('gold', 3), powder('silver')]).processingTime(100)

})

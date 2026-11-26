// priority: 6800

ServerEvents.recipes(event => {
    const hasCwiSterilizingRecipe = event.recipes.cwi && typeof event.recipes.cwi.sterilzing === 'function'

// Petri Dish And Agar Plate Recipes

    event.shaped('kubejs:empty_petri_dish', ['A A', 'BAB'], { A: sheet('brass'), B: ingot('brass') })
    event.recipes.create.deploying('kubejs:petri_dish', ['kubejs:empty_petri_dish', 'minecraft:glass_pane'])
    if (hasCwiSterilizingRecipe) event.recipes.cwi.sterilzing('kubejs:sterile_petri_dish', 'kubejs:petri_dish')

// Microbe Culture Recipes

    global.microbes.forEach(microbe => {
        const name = microbe.name
        const inoculated = `kubejs:inoculated_${name}_petri_dish`
        event.recipes.create.deploying(inoculated, ['kubejs:sterile_petri_dish', `kubejs:${name}`])

        const transition = `kubejs:processing_${name}_petri_dish`

        microbe.variants.forEach(variant => {
            const trait = variant.trait
            const agarPlate = `kubejs:${trait}_${name}_agar_plate`

            event.recipes.vintageimprovements
                .curving([`kubejs:sealed_${trait}_${name}_agar_plate`], agarPlate)
                .itemAsHead('kubejs:capping_head')
            event.recipes.vintageimprovements
                .curving(
                    ['kubejs:petri_dish', `${variant.count}x kubejs:${name}`],
                    `kubejs:cultured_${trait}_${name}_agar_plate`
                )
                .itemAsHead('kubejs:capping_head')

            const steps = []
            variant.steps.forEach(step => {
                const count = step.count || 1
                for (let i = 0; i < count; i++) {
                    if (step.type === 'deploying') {
                        let ingredient = step.item
                        if (typeof ingredient === 'object' && ingredient.fluid) {
                            ingredient = `${ingredient.amount}x ${ingredient.fluid}`
                        }
                        steps.push(event.recipes.create.deploying(transition, [transition, ingredient]))
                    } else if (step.type === 'filling') {
                        steps.push(
                            event.recipes.create.filling(transition, [transition, Fluid(`${step.amount}x ${step.fluid}`)])
                        )
                    }
                }
            })

            event.recipes.create
                .sequenced_assembly(agarPlate, inoculated, steps)
                .transitionalItem(transition)
                .loops(1)
                .id(`cwi:microbes_culture/${name}/${trait}`)
        })
    })
})

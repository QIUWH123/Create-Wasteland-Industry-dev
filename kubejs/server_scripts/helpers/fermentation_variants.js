// priority: 6700

// Fermentation Variants Retain The Bulk Fermenter's Nine-Slot Limit
function addFermentingRecipes(event, ingredients, results, processingTime, heatRequirement, types) {
    if (results.length === 0) return
    const itemInputCount = ingredients.reduce((count, ingredient) => {
        if (typeof ingredient !== 'string') return count + (ingredient.count || 0)
        const id = ingredient.replace(/^\d+x?\s+/, '')
        if (!id.startsWith('#') && Fluid.exists(id)) return count
        const amount = /^(\d+)x?\s+/.exec(ingredient)
        return count + (amount ? Number(amount[1]) : 1)
    }, 0)

    types.forEach(type => {
    // The Bulk Fermenter Has Nine Item Slots, So Larger Recipes Remain In The Basin
        if (type === 'bulk' && itemInputCount > 9) return
        const recipe = event.recipes.createdieselgenerators[type + '_fermenting'](results, ingredients)
            .processingTime(processingTime)
        if (heatRequirement === 'heated') recipe.heated()
        else if (heatRequirement === 'superheated') recipe.superheated()
    })
}

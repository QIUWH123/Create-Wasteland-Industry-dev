// priority: 6700

// Fermentation Variants Retain Optional-Mod Guards And The Bulk Fermenter's Nine-Slot Limit
function addFermentingRecipes(event, ingredients, results, processingTime, heatRequirement, types) {
    const unavailableMods = ['biomancy', 'geode_plus'].filter(mod => !Platform.isLoaded(mod))
    const ingredientIds = ingredients.map(ingredient =>
        typeof ingredient === 'string' ? ingredient.replace(/^\d+x?\s+/, '') : String(ingredient.id || '')
    )
    if (ingredientIds.some(id => unavailableMods.some(mod => id.startsWith(mod + ':')))) return
    results = results.filter(result => {
        const id = typeof result === 'string' ? result.replace(/^\d+x?\s+/, '') : String(result.id || '')
        return !unavailableMods.some(mod => id.startsWith(mod + ':'))
    })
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
        const recipe = event.recipes.createdieselgenerators[type + '_fermenting'](results, ingredients, processingTime)
        if (heatRequirement) recipe.set('heat_requirement', heatRequirement)
    })
}

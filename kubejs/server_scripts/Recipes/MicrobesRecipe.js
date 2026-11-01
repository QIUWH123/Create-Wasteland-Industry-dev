// Fermentation Variants Retain Optional-Mod Guards And The Bulk Fermenter's Nine-Slot Limit
function addFermentingRecipes(event, ingredients, results, processingTime, heatRequirement, types) {
    const unavailableMods = ['biomancy', 'geode_plus'].filter(mod => !Platform.isLoaded(mod))
    const ingredientIds = ingredients.map(ingredient => typeof ingredient === 'string' ? ingredient.replace(/^\d+x?\s+/, '') : String(ingredient.id || ''))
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

ServerEvents.recipes(function(event) {
    const buddingNamespace = Platform.isLoaded('cwi') ? 'cwi' : 'kubejs'

// General Recipes
    addFermentingRecipes(event,
        [
            'kubejs:raw_soil',
            'tfmg:nitrate_dust',
            'minecraft:bone_meal',
            '#cwi:basic_materials',
            '250x kubejs:distilled_water'
        ],
        [
            'minecraft:dirt'
        ],
        600, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:raw_soil',
            '125x kubejs:nitrate_solution',
            'minecraft:bone_meal',
            '#cwi:basic_materials',
            '125x kubejs:distilled_water'
        ],
        [
            'minecraft:dirt'
        ],
        600, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:raw_soil',
            '100x kubejs:nitrogen_fertilizer',
            '#cwi:basic_materials'
        ],
        [
            'minecraft:dirt'
        ],
        300, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '500x kubejs:raw_brine'
        ],
        [
            '3x ratatouille:salt',
            'biomancy:stone_powder'
        ],
        300, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '500x kubejs:alkaline_brine'
        ],
        [
            '2x ratatouille:salt',
            'kubejs:soda_powder',
            'biomancy:stone_powder'
        ],
        300, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '500x minecraft:water'
        ],
        [
            CreateItem.of(Item.of('ratatouille:salt'), 0.13),
            { id: 'biomancy:stone_powder', chance: 0.6 }
        ],
        300, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '500x kubejs:steam'
        ],
        [
            '150x kubejs:distilled_water'
        ],
        1200, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'ratatouille:compost_mass',
            '100x createdieselgenerators:plant_oil'
        ],
        [
            'ratatouille:compost_residue',
            '50x ratatouille:bio_gas',
            '100x ratatouille:compost_tea'
        ],
        2400, undefined, ['basin', 'bulk']
    )

// Bulk Only
    addFermentingRecipes(event,
        [
            '#minecraft:logs'
        ],
        [
            'kubejs:charcoal_powder',
            '200x kubejs:wood_vinegar',
            '75x ratatouille:bio_gas'
        ],
        1800, 'heated', ['bulk']
    )

    addFermentingRecipes(event,
        [
            'createdieselgenerators:chip_wood_beam'
        ],
        [
            'kubejs:dark_ash',
            CreateItem.of(Item.of('kubejs:dark_ash'), 0.5),
            '60x kubejs:wood_vinegar',
            '30x ratatouille:bio_gas'
        ],
        1200, 'heated', ['bulk']
    )

    addFermentingRecipes(event,
        [
            'createdieselgenerators:chip_wood_block'
        ],
        [
            'kubejs:dark_ash',
            '30x kubejs:wood_vinegar',
            '15x ratatouille:bio_gas'
        ],
        900, 'heated', ['bulk']
    )

// Lichen
    addFermentingRecipes(event,
        [
            'kubejs:soaked_depleted_dirt',
            'minecraft:glow_lichen',
            '250x kubejs:distilled_water'
        ],
        [
            'kubejs:raw_soil',
            'minecraft:glow_lichen'
        ],
        1500, undefined, ['basin', 'bulk']
    )

// Fermento Mycetes
    addFermentingRecipes(event,
        [
            'kubejs:powdered_fermento_mycetes',
            '3x #createdieselgenerators:fermentable',
            '250x kubejs:syrup',
            '1000x kubejs:distilled_water'
        ],
        [
            'kubejs:fermento_mycetes'
        ],
        1000, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:powdered_fermento_mycetes',
            '3x #createdieselgenerators:fermentable',
            '2x minecraft:sugar',
            '1000x kubejs:distilled_water'
        ],
        [
            'kubejs:fermento_mycetes'
        ],
        1000, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '#createdieselgenerators:fermentable',
            'kubejs:fermento_mycetes',
            '500x kubejs:distilled_water'
        ],
        [
            '500x createdieselgenerators:ethanol',
            'kubejs:fermento_mycetes'
        ],
        600, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '1x kubejs:syrup',
            'kubejs:fermento_mycetes',
            '5x kubejs:distilled_water'
        ],
        [
            '5x createdieselgenerators:ethanol',
            'kubejs:fermento_mycetes'
        ],
        4, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:fermento_mycetes',
            '10x createdieselgenerators:ethanol'
        ],
        [
            '10x kubejs:acetic_acid',
            '2x minecraft:water',
            'kubejs:fermento_mycetes'
        ],
        50, undefined, ['basin', 'bulk']
    )

// Acidolys Bacillus
    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            '4x kubejs:stone_powder'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.47),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.23),
            { id: 'biomancy:stone_powder', chance: 0.13 },
            'kubejs:acidolys_bacillus'
        ],
        500, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'minecraft:gravel'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.47),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.23),
            { id: 'biomancy:stone_powder', chance: 0.13 },
            'kubejs:acidolys_bacillus'
        ],
        750, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'minecraft:cobblestone'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.47),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.23),
            { id: 'biomancy:stone_powder', chance: 0.13 },
            'kubejs:acidolys_bacillus'
        ],
        1000, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            '4x kubejs:deepslate_powder'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.67),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.33),
            { id: 'biomancy:stone_powder', chance: 0.17 },
            'kubejs:acidolys_bacillus'
        ],
        500, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:deepslate_gravel'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.67),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.33),
            { id: 'biomancy:stone_powder', chance: 0.17 },
            'kubejs:acidolys_bacillus'
        ],
        750, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'minecraft:cobbled_deepslate'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.67),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.33),
            { id: 'biomancy:stone_powder', chance: 0.17 },
            'kubejs:acidolys_bacillus'
        ],
        1000, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'minecraft:deepslate'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.67),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.33),
            { id: 'biomancy:stone_powder', chance: 0.17 },
            'kubejs:acidolys_bacillus'
        ],
        1250, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            '4x kubejs:schist_powder'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.50),
            { id: 'biomancy:stone_powder', chance: 0.20 },
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.15),
            CreateItem.of(Item.of('kubejs:nickel_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        650, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:schist_gravel'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.50),
            { id: 'biomancy:stone_powder', chance: 0.20 },
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.15),
            CreateItem.of(Item.of('kubejs:nickel_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        975, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:cobbled_schist'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.50),
            { id: 'biomancy:stone_powder', chance: 0.20 },
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.15),
            CreateItem.of(Item.of('kubejs:nickel_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        1300, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:schist'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.50),
            { id: 'biomancy:stone_powder', chance: 0.20 },
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.15),
            CreateItem.of(Item.of('kubejs:nickel_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        1625, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            '4x kubejs:gneiss_powder'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.80),
            { id: 'biomancy:stone_powder', chance: 0.10 },
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.20),
            CreateItem.of(Item.of('kubejs:nickel_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        850, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:gneiss_gravel'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.80),
            { id: 'biomancy:stone_powder', chance: 0.10 },
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.20),
            CreateItem.of(Item.of('kubejs:nickel_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        1275, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:cobbled_gneiss'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.80),
            { id: 'biomancy:stone_powder', chance: 0.10 },
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.20),
            CreateItem.of(Item.of('kubejs:nickel_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        1700, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:gneiss'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.80),
            { id: 'biomancy:stone_powder', chance: 0.10 },
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.20),
            CreateItem.of(Item.of('kubejs:nickel_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        2125, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            '4x kubejs:rhyolite_powder'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.90),
            { id: 'biomancy:stone_powder', chance: 0.05 },
            CreateItem.of(Item.of('kubejs:lithium_powder'), 0.05),
            'kubejs:acidolys_bacillus'
        ],
        850, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:rhyolite_gravel'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.90),
            { id: 'biomancy:stone_powder', chance: 0.05 },
            CreateItem.of(Item.of('kubejs:lithium_powder'), 0.05),
            'kubejs:acidolys_bacillus'
        ],
        1275, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:cobbled_rhyolite'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.90),
            { id: 'biomancy:stone_powder', chance: 0.05 },
            CreateItem.of(Item.of('kubejs:lithium_powder'), 0.05),
            'kubejs:acidolys_bacillus'
        ],
        1700, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:rhyolite'
        ],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.90),
            { id: 'biomancy:stone_powder', chance: 0.05 },
            CreateItem.of(Item.of('kubejs:lithium_powder'), 0.05),
            'kubejs:acidolys_bacillus'
        ],
        2125, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            '4x kubejs:shale_powder'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.60),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:sulfur_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        350, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:shale_gravel'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.60),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:sulfur_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        525, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:cobbled_shale'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.60),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:sulfur_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        700, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:shale'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.60),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:sulfur_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        875, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            '4x kubejs:conglomerate_powder'
        ],
        [
            { id: 'biomancy:stone_powder', chance: 0.50 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.20),
            'kubejs:acidolys_bacillus'
        ],
        450, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:conglomerate_gravel'
        ],
        [
            { id: 'biomancy:stone_powder', chance: 0.50 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.20),
            'kubejs:acidolys_bacillus'
        ],
        675, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:cobbled_conglomerate'
        ],
        [
            { id: 'biomancy:stone_powder', chance: 0.50 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.20),
            'kubejs:acidolys_bacillus'
        ],
        900, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:conglomerate'
        ],
        [
            { id: 'biomancy:stone_powder', chance: 0.50 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.20),
            'kubejs:acidolys_bacillus'
        ],
        1125, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            '4x kubejs:phyllite_powder'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.40),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.40),
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        450, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:phyllite_gravel'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.40),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.40),
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        675, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:cobbled_phyllite'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.40),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.40),
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        900, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:phyllite'
        ],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.40),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.40),
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        1125, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            '4x kubejs:darkslate_powder'
        ],
        [
            { id: 'biomancy:stone_powder', chance: 0.50 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.20),
            CreateItem.of(Item.of('kubejs:copper_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        750, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:darkslate_gravel'
        ],
        [
            { id: 'biomancy:stone_powder', chance: 0.50 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.20),
            CreateItem.of(Item.of('kubejs:copper_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        1125, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:cobbled_darkslate'
        ],
        [
            { id: 'biomancy:stone_powder', chance: 0.50 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.20),
            CreateItem.of(Item.of('kubejs:copper_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        1500, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:acidolys_bacillus',
            'kubejs:darkslate'
        ],
        [
            { id: 'biomancy:stone_powder', chance: 0.50 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.30),
            CreateItem.of(Item.of('kubejs:iron_powder'), 0.20),
            CreateItem.of(Item.of('kubejs:copper_powder'), 0.10),
            'kubejs:acidolys_bacillus'
        ],
        1875, undefined, ['basin', 'bulk']
    )

// Carbofusor Spirillum
    addFermentingRecipes(event,
        [
            'kubejs:powdered_carbofusor_spirillum',
            '2x kubejs:yeast_paste',
            '6x kubejs:coal_powder',
            '250x kubejs:syrup',
            '1000x kubejs:distilled_water'
        ],
        [
            'kubejs:carbofusor_spirillum'
        ],
        3000, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:powdered_carbofusor_spirillum',
            '2x kubejs:yeast_paste',
            '6x kubejs:coal_powder',
            '2x minecraft:sugar',
            '1000x kubejs:distilled_water'
        ],
        [
            'kubejs:carbofusor_spirillum'
        ],
        3000, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:carbofusor_spirillum',
            'minecraft:coal',
            '100x minecraft:water'
        ],
        [
            '50x tfmg:crude_oil',
            '100x kubejs:carbon_dioxide',
            'kubejs:carbofusor_spirillum'
        ],
        150, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '4x kubejs:peat',
            'kubejs:carbofusor_spirillum'
        ],
        [
            '2x kubejs:lignite_item',
            CreateItem.of(Item.of('kubejs:lignite_item'), 0.37),
            '50x kubejs:methane',
            'kubejs:carbofusor_spirillum'
        ],
        1200, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '4x kubejs:peat',
            'minecraft:clay',
            'kubejs:carbofusor_spirillum'
        ],
        [
            '2x kubejs:lignite_item',
            CreateItem.of(Item.of('kubejs:lignite_item'), 0.75),
            '100x kubejs:humic_acid_slurry',
            'minecraft:clay',
            'kubejs:carbofusor_spirillum'
        ],
        1200, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '4x kubejs:peat',
            '4x minecraft:clay',
            'kubejs:carbofusor_spirillum'
        ],
        [
            '2x kubejs:lignite_item',
            CreateItem.of(Item.of('kubejs:lignite_item'), 0.75),
            '100x kubejs:humic_acid_slurry',
            'minecraft:clay',
            'kubejs:carbofusor_spirillum'
        ],
        1200, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '4x kubejs:lignite_item',
            'kubejs:carbofusor_spirillum'
        ],
        [
            '2x kubejs:bituminous_coal',
            CreateItem.of(Item.of('kubejs:bituminous_coal'), 0.75),
            'kubejs:carbofusor_spirillum'
        ],
        1200, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '4x kubejs:bituminous_coal',
            'kubejs:carbofusor_spirillum'
        ],
        [
            '2x minecraft:coal',
            CreateItem.of(Item.of('minecraft:coal'), 0.75),
            '100x kubejs:methane',
            'kubejs:carbofusor_spirillum'
        ],
        1800, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '5x kubejs:syngas',
            'kubejs:carbofusor_spirillum',
            'kubejs:iron_catalyst'
        ],
        [
            '5x kubejs:methanol',
            'kubejs:carbofusor_spirillum',
            'kubejs:iron_catalyst'
        ],
        12, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '5x kubejs:syngas',
            'kubejs:carbofusor_spirillum',
            'kubejs:sulfur_copper_catalyst',
            'kubejs:nickel_catalyst'
        ],
        [
            '5x kubejs:methanol',
            'kubejs:carbofusor_spirillum',
            'kubejs:sulfur_copper_catalyst',
            'kubejs:nickel_catalyst'
        ],
        6, 'heated', ['basin', 'bulk']
    )

// Nitrofix Rhizobium
    addFermentingRecipes(event,
        [
            '4x minecraft:water',
            'kubejs:nitrofix_rhizobium'
        ],
        [
            '1x kubejs:ammonia_solution',
            'kubejs:nitrofix_rhizobium'
        ],
        180, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '6x minecraft:water',
            '1x kubejs:syrup',
            'kubejs:nitrofix_rhizobium'
        ],
        [
            '3x kubejs:ammonia_solution',
            '1x kubejs:carbon_dioxide',
            'kubejs:nitrofix_rhizobium'
        ],
        60, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '1x kubejs:ammonia_solution',
            'kubejs:nitrofix_rhizobium'
        ],
        [
            '1x kubejs:nitrate_solution',
            'kubejs:nitrofix_rhizobium'
        ],
        20, undefined, ['basin', 'bulk']
    )

// Crystallum Coccus
    addFermentingRecipes(event,
        [
            '1000x kubejs:redstone_acid',
            '1000x kubejs:caustic_soda',
            'minecraft:budding_amethyst',
            'kubejs:crystallum_coccus'
        ],
        [
            `${buddingNamespace}:infected_budding_amethyst`
        ],
        2400, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '1000x kubejs:redstone_acid',
            '1000x kubejs:caustic_soda',
            'geode_plus:budding_nether_quartz',
            'kubejs:crystallum_coccus'
        ],
        [
            `${buddingNamespace}:infected_budding_quartz`
        ],
        2400, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            Fluid.sizedIngredientOf('#cwi:water', 100),
            'kubejs:amethyst_powder',
            'kubejs:crystallum_coccus'
        ],
        [
            'minecraft:amethyst_shard',
            'kubejs:crystallum_coccus'
        ],
        300, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            Fluid.sizedIngredientOf('#cwi:water', 100),
            'kubejs:quartz_powder',
            'kubejs:crystallum_coccus'
        ],
        [
            'minecraft:quartz',
            'kubejs:crystallum_coccus'
        ],
        300, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            Fluid.sizedIngredientOf('#cwi:water', 100),
            'kubejs:lapis_powder',
            'kubejs:crystallum_coccus'
        ],
        [
            'minecraft:lapis_lazuli',
            'kubejs:crystallum_coccus'
        ],
        300, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            Fluid.sizedIngredientOf('#cwi:water', 100),
            'kubejs:sulfur_powder',
            'kubejs:crystallum_coccus'
        ],
        [
            'kubejs:sulfur_item',
            'kubejs:crystallum_coccus'
        ],
        300, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            Fluid.sizedIngredientOf('#cwi:water', 100),
            'minecraft:redstone',
            'kubejs:crystallum_coccus'
        ],
        [
            'kubejs:redstone',
            'kubejs:crystallum_coccus'
        ],
        300, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            Fluid.sizedIngredientOf('#cwi:water', 100),
            'kubejs:fluorite_powder',
            'kubejs:crystallum_coccus'
        ],
        [
            'kubejs:fluorite',
            'kubejs:crystallum_coccus'
        ],
        300, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            Fluid.sizedIngredientOf('#cwi:water', 100),
            'kubejs:flint_powder',
            'kubejs:crystallum_coccus'
        ],
        [
            'minecraft:flint',
            'kubejs:crystallum_coccus'
        ],
        300, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            Fluid.sizedIngredientOf('#cwi:water', 100),
            'kubejs:halite_powder',
            'kubejs:crystallum_coccus'
        ],
        [
            'kubejs:halite_item',
            'kubejs:crystallum_coccus'
        ],
        300, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '125x kubejs:raw_brine',
            'kubejs:crystallum_coccus'
        ],
        [
            'kubejs:halite_item',
            'kubejs:crystallum_coccus'
        ],
        300, undefined, ['basin', 'bulk']
    )

// Putrelys Sporogenes
    addFermentingRecipes(event,
        [
            'kubejs:powdered_putrelys_sporogenes',
            '2x kubejs:yeast_paste',
            '3x ratatouille:compost_residue',
            '250x kubejs:syrup',
            '1000x kubejs:distilled_water'
        ],
        [
            'kubejs:putrelys_sporogenes'
        ],
        3000, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:powdered_putrelys_sporogenes',
            '2x kubejs:yeast_paste',
            '3x ratatouille:compost_residue',
            '2x minecraft:sugar',
            '1000x kubejs:distilled_water'
        ],
        [
            'kubejs:putrelys_sporogenes'
        ],
        3000, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'ratatouille:compost_mass',
            '100x createdieselgenerators:plant_oil',
            'kubejs:putrelys_sporogenes'
        ],
        [
            'ratatouille:compost_residue',
            '50x ratatouille:bio_gas',
            '100x ratatouille:compost_tea',
            'kubejs:putrelys_sporogenes'
        ],
        600, undefined, ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'ratatouille:compost_residue',
            'kubejs:putrelys_sporogenes'
        ],
        [
            'kubejs:peat',
            '25x ratatouille:bio_gas',
            'kubejs:putrelys_sporogenes'
        ],
        1200, undefined, ['basin', 'bulk']
    )

// Vulcan Thermus
    addFermentingRecipes(event,
        [
            'kubejs:vulcan_thermus',
            '10x createdieselgenerators:ethanol',
            '10x kubejs:oxygen'
        ],
        [
            '10x kubejs:acetic_acid',
            '10x minecraft:water',
            'kubejs:vulcan_thermus'
        ],
        5, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'minecraft:charcoal',
            '100x minecraft:water',
            'kubejs:vulcan_thermus'
        ],
        [
            '100x kubejs:syngas',
            'kubejs:vulcan_thermus'
        ],
        400, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:charcoal_powder',
            '100x minecraft:water',
            'kubejs:vulcan_thermus'
        ],
        [
            '100x kubejs:syngas',
            'kubejs:vulcan_thermus'
        ],
        300, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            'kubejs:sulfur_powder',
            '100x kubejs:oxygen',
            'kubejs:vulcan_thermus'
        ],
        [
            '100x kubejs:sulfur_dioxide',
            'kubejs:vulcan_thermus'
        ],
        200, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '100x kubejs:hydrogen_sulfide',
            '150x kubejs:oxygen',
            'kubejs:vulcan_thermus'
        ],
        [
            '100x kubejs:sulfur_dioxide',
            '100x minecraft:water',
            'kubejs:vulcan_thermus'
        ],
        150, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '500x kubejs:raw_brine',
            'kubejs:vulcan_thermus'
        ],
        [
            '4x ratatouille:salt',
            '500x minecraft:water',
            'kubejs:vulcan_thermus'
        ],
        200, 'heated', ['basin', 'bulk']
    )

    addFermentingRecipes(event,
        [
            '500x kubejs:alkaline_brine',
            'kubejs:vulcan_thermus'
        ],
        [
            '3x ratatouille:salt',
            'kubejs:soda_powder',
            '500x minecraft:water',
            'kubejs:vulcan_thermus'
        ],
        200, 'heated', ['basin', 'bulk']
    )
})

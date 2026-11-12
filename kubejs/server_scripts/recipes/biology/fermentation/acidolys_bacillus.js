// priority: 6697

ServerEvents.recipes(function (event) {
// Acidolys Bacillus
    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', '4x kubejs:stone_powder'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.47),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.23),
            { id: 'biomancy:stone_powder', chance: 0.13 },
            'kubejs:acidolys_bacillus'
        ],
        500,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'minecraft:gravel'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.47),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.23),
            { id: 'biomancy:stone_powder', chance: 0.13 },
            'kubejs:acidolys_bacillus'
        ],
        750,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'minecraft:cobblestone'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.47),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.23),
            { id: 'biomancy:stone_powder', chance: 0.13 },
            'kubejs:acidolys_bacillus'
        ],
        1000,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', '4x kubejs:deepslate_powder'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.67),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.33),
            { id: 'biomancy:stone_powder', chance: 0.17 },
            'kubejs:acidolys_bacillus'
        ],
        500,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:deepslate_gravel'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.67),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.33),
            { id: 'biomancy:stone_powder', chance: 0.17 },
            'kubejs:acidolys_bacillus'
        ],
        750,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'minecraft:cobbled_deepslate'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.67),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.33),
            { id: 'biomancy:stone_powder', chance: 0.17 },
            'kubejs:acidolys_bacillus'
        ],
        1000,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'minecraft:deepslate'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.67),
            CreateItem.of(Item.of('kubejs:flint_powder'), 0.33),
            { id: 'biomancy:stone_powder', chance: 0.17 },
            'kubejs:acidolys_bacillus'
        ],
        1250,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', '4x kubejs:schist_powder'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.5),
            { id: 'biomancy:stone_powder', chance: 0.2 },
            CreateItem.of(Item.of(powder('iron')), 0.15),
            CreateItem.of(Item.of(powder('nickel')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        650,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:schist_gravel'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.5),
            { id: 'biomancy:stone_powder', chance: 0.2 },
            CreateItem.of(Item.of(powder('iron')), 0.15),
            CreateItem.of(Item.of(powder('nickel')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        975,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:cobbled_schist'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.5),
            { id: 'biomancy:stone_powder', chance: 0.2 },
            CreateItem.of(Item.of(powder('iron')), 0.15),
            CreateItem.of(Item.of(powder('nickel')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        1300,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:schist'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.5),
            { id: 'biomancy:stone_powder', chance: 0.2 },
            CreateItem.of(Item.of(powder('iron')), 0.15),
            CreateItem.of(Item.of(powder('nickel')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        1625,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', '4x kubejs:gneiss_powder'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.8),
            { id: 'biomancy:stone_powder', chance: 0.1 },
            CreateItem.of(Item.of(powder('iron')), 0.2),
            CreateItem.of(Item.of(powder('nickel')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        850,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:gneiss_gravel'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.8),
            { id: 'biomancy:stone_powder', chance: 0.1 },
            CreateItem.of(Item.of(powder('iron')), 0.2),
            CreateItem.of(Item.of(powder('nickel')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        1275,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:cobbled_gneiss'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.8),
            { id: 'biomancy:stone_powder', chance: 0.1 },
            CreateItem.of(Item.of(powder('iron')), 0.2),
            CreateItem.of(Item.of(powder('nickel')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        1700,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:gneiss'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.8),
            { id: 'biomancy:stone_powder', chance: 0.1 },
            CreateItem.of(Item.of(powder('iron')), 0.2),
            CreateItem.of(Item.of(powder('nickel')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        2125,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', '4x kubejs:rhyolite_powder'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.9),
            { id: 'biomancy:stone_powder', chance: 0.05 },
            CreateItem.of(Item.of(powder('lithium')), 0.05),
            'kubejs:acidolys_bacillus'
        ],
        850,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:rhyolite_gravel'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.9),
            { id: 'biomancy:stone_powder', chance: 0.05 },
            CreateItem.of(Item.of(powder('lithium')), 0.05),
            'kubejs:acidolys_bacillus'
        ],
        1275,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:cobbled_rhyolite'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.9),
            { id: 'biomancy:stone_powder', chance: 0.05 },
            CreateItem.of(Item.of(powder('lithium')), 0.05),
            'kubejs:acidolys_bacillus'
        ],
        1700,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:rhyolite'],
        [
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.9),
            { id: 'biomancy:stone_powder', chance: 0.05 },
            CreateItem.of(Item.of(powder('lithium')), 0.05),
            'kubejs:acidolys_bacillus'
        ],
        2125,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', '4x kubejs:shale_powder'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.6),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.3),
            CreateItem.of(Item.of('kubejs:sulfur_powder'), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        350,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:shale_gravel'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.6),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.3),
            CreateItem.of(Item.of('kubejs:sulfur_powder'), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        525,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:cobbled_shale'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.6),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.3),
            CreateItem.of(Item.of('kubejs:sulfur_powder'), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        700,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:shale'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.6),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.3),
            CreateItem.of(Item.of('kubejs:sulfur_powder'), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        875,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', '4x kubejs:conglomerate_powder'],
        [
            { id: 'biomancy:stone_powder', chance: 0.5 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.3),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.2),
            'kubejs:acidolys_bacillus'
        ],
        450,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:conglomerate_gravel'],
        [
            { id: 'biomancy:stone_powder', chance: 0.5 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.3),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.2),
            'kubejs:acidolys_bacillus'
        ],
        675,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:cobbled_conglomerate'],
        [
            { id: 'biomancy:stone_powder', chance: 0.5 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.3),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.2),
            'kubejs:acidolys_bacillus'
        ],
        900,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:conglomerate'],
        [
            { id: 'biomancy:stone_powder', chance: 0.5 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.3),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.2),
            'kubejs:acidolys_bacillus'
        ],
        1125,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', '4x kubejs:phyllite_powder'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.4),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.4),
            CreateItem.of(Item.of(powder('iron')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        450,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:phyllite_gravel'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.4),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.4),
            CreateItem.of(Item.of(powder('iron')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        675,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:cobbled_phyllite'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.4),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.4),
            CreateItem.of(Item.of(powder('iron')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        900,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:phyllite'],
        [
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.4),
            CreateItem.of(Item.of('kubejs:quartz_powder'), 0.4),
            CreateItem.of(Item.of(powder('iron')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        1125,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', '4x kubejs:darkslate_powder'],
        [
            { id: 'biomancy:stone_powder', chance: 0.5 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.3),
            CreateItem.of(Item.of(powder('iron')), 0.2),
            CreateItem.of(Item.of(powder('copper')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        750,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:darkslate_gravel'],
        [
            { id: 'biomancy:stone_powder', chance: 0.5 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.3),
            CreateItem.of(Item.of(powder('iron')), 0.2),
            CreateItem.of(Item.of(powder('copper')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        1125,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:cobbled_darkslate'],
        [
            { id: 'biomancy:stone_powder', chance: 0.5 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.3),
            CreateItem.of(Item.of(powder('iron')), 0.2),
            CreateItem.of(Item.of(powder('copper')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        1500,
        undefined,
        ['basin', 'bulk']
    )

    addFermentingRecipes(
        event,
        ['kubejs:acidolys_bacillus', 'kubejs:darkslate'],
        [
            { id: 'biomancy:stone_powder', chance: 0.5 },
            CreateItem.of(Item.of('kubejs:clay_powder'), 0.3),
            CreateItem.of(Item.of(powder('iron')), 0.2),
            CreateItem.of(Item.of(powder('copper')), 0.1),
            'kubejs:acidolys_bacillus'
        ],
        1875,
        undefined,
        ['basin', 'bulk']
    )
})

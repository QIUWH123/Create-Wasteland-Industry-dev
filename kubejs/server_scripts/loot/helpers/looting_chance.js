// priority: 8700

// Keep The Old Base + Looting Level Chance, Including Levels Above Looting III.
const linearLootingChance = chance => {
    return {
        condition: 'minecraft:random_chance_with_enchanted_bonus',
        unenchanted_chance: chance,
        enchanted_chance: {
            type: 'minecraft:linear',
            base: chance + 1,
            per_level_above_first: 1
        },
        enchantment: 'minecraft:looting'
    }
}

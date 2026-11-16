// priority: 9792

// Original Crystal Families
global.crystalFamilies = [
    {
        budding: 'cwi:budding_quartz',
        stages: ['cwi:small_quartz_bud', 'cwi:medium_quartz_bud', 'cwi:large_quartz_bud', 'cwi:quartz_crystal'],
        block: 'cwi:quartz_crystal_block',
        shard: 'minecraft:quartz',
        growthChance: 0.2,
        color: '#C7C2B7',
        toolTag: 'minecraft:needs_stone_tool'
    },
    {
        budding: 'cwi:budding_echo',
        stages: ['cwi:small_echo_bud', 'cwi:medium_echo_bud', 'cwi:large_echo_bud', 'cwi:echo_crystal'],
        shard: 'minecraft:echo_shard',
        growthChance: 1 / 15,
        color: '#23545C',
        toolTag: 'minecraft:needs_iron_tool'
    }
]

// priority: 8800

const ash = 'kubejs:ash'
const boneFragments = Platform.isLoaded('biomancy') ? 'biomancy:bone_fragments' : 'minecraft:bone'
const GRENADE = [
    LootEntry.of('tfmg:copper_grenade').withWeight(100),
    LootEntry.of('tfmg:zinc_grenade').withWeight(100),
    LootEntry.of('tfmg:thermite_grenade').withWeight(100)
]

const BANNER_PATTERNS = [
    LootEntry.of('minecraft:flower_banner_pattern').withWeight(100),
    LootEntry.of('minecraft:creeper_banner_pattern').withWeight(100),
    LootEntry.of('minecraft:skull_banner_pattern').withWeight(100),
    LootEntry.of('minecraft:mojang_banner_pattern').withWeight(100),
    LootEntry.of('minecraft:globe_banner_pattern').withWeight(100),
    LootEntry.of('minecraft:piglin_banner_pattern').withWeight(100)
]

const POLISH_EQUIPMENTS = [
    LootEntry.of('kubejs:fine_whetstone').withWeight(10),
    LootEntry.of('kubejs:small_hammer').withWeight(10),
    LootEntry.of('kubejs:whetstone').withWeight(30),
    LootEntry.of('create:sand_paper').withWeight(50)
]

const BOWS = [LootEntry.of('minecraft:bow').withWeight(60), LootEntry.of('minecraft:crossbow').withWeight(40)]

const SWORDS_RICH = [
    LootEntry.of('kubejs:zinc_sword').withWeight(10),
    LootEntry.of('kubejs:rusted_iron_sword').withWeight(40),
    LootEntry.of('kubejs:copper_sword').withWeight(20),
    LootEntry.of('kubejs:lead_sword').withWeight(10),
    LootEntry.of('minecraft:iron_sword').withWeight(20)
]

const SWORDS_NORMAL = [
    LootEntry.of('minecraft:stone_sword').withWeight(30),
    LootEntry.of('kubejs:zinc_sword').withWeight(10),
    LootEntry.of('kubejs:rusted_iron_sword').withWeight(50),
    LootEntry.of('kubejs:copper_sword').withWeight(10)
]

const SWORDS_POOR = [
    LootEntry.of('minecraft:wooden_sword').withWeight(25),
    LootEntry.of('minecraft:stone_sword').withWeight(75)
]

const AXES_RICH = [
    LootEntry.of('kubejs:zinc_axe').withWeight(10),
    LootEntry.of('kubejs:rusted_iron_axe').withWeight(40),
    LootEntry.of('kubejs:copper_axe').withWeight(20),
    LootEntry.of('kubejs:lead_axe').withWeight(10),
    LootEntry.of('minecraft:iron_axe').withWeight(20)
]

const AXES_NORMAL = [
    LootEntry.of('minecraft:stone_axe').withWeight(30),
    LootEntry.of('kubejs:zinc_axe').withWeight(10),
    LootEntry.of('kubejs:rusted_iron_axe').withWeight(50),
    LootEntry.of('kubejs:copper_axe').withWeight(10)
]

const AXES_POOR = [
    LootEntry.of('minecraft:wooden_axe').withWeight(25),
    LootEntry.of('minecraft:stone_axe').withWeight(75)
]

const PICKAXES_RICH = [
    LootEntry.of('kubejs:zinc_pickaxe').withWeight(10),
    LootEntry.of('kubejs:rusted_iron_pickaxe').withWeight(40),
    LootEntry.of('kubejs:copper_pickaxe').withWeight(20),
    LootEntry.of('kubejs:lead_pickaxe').withWeight(10),
    LootEntry.of('minecraft:iron_pickaxe').withWeight(20)
]

const PICKAXES_NORMAL = [
    LootEntry.of('minecraft:stone_pickaxe').withWeight(30),
    LootEntry.of('kubejs:zinc_pickaxe').withWeight(10),
    LootEntry.of('kubejs:rusted_iron_pickaxe').withWeight(50),
    LootEntry.of('kubejs:copper_pickaxe').withWeight(10)
]

const PICKAXES_POOR = [
    LootEntry.of('minecraft:wooden_pickaxe').withWeight(25),
    LootEntry.of('minecraft:stone_pickaxe').withWeight(75)
]

const SHOVELS_RICH = [
    LootEntry.of('kubejs:zinc_shovel').withWeight(10),
    LootEntry.of('kubejs:rusted_iron_shovel').withWeight(40),
    LootEntry.of('kubejs:copper_shovel').withWeight(20),
    LootEntry.of('kubejs:lead_shovel').withWeight(10),
    LootEntry.of('minecraft:iron_shovel').withWeight(20)
]

const SHOVELS_NORMAL = [
    LootEntry.of('minecraft:stone_shovel').withWeight(30),
    LootEntry.of('kubejs:zinc_shovel').withWeight(10),
    LootEntry.of('kubejs:rusted_iron_shovel').withWeight(50),
    LootEntry.of('kubejs:copper_shovel').withWeight(10)
]

const SHOVELS_POOR = [
    LootEntry.of('minecraft:wooden_shovel').withWeight(25),
    LootEntry.of('minecraft:stone_shovel').withWeight(75)
]

const HOES_RICH = [
    LootEntry.of('kubejs:zinc_hoe').withWeight(10),
    LootEntry.of('kubejs:rusted_iron_hoe').withWeight(40),
    LootEntry.of('kubejs:copper_hoe').withWeight(20),
    LootEntry.of('kubejs:lead_hoe').withWeight(10),
    LootEntry.of('minecraft:iron_hoe').withWeight(20)
]

const HOES_NORMAL = [
    LootEntry.of('minecraft:stone_hoe').withWeight(30),
    LootEntry.of('kubejs:zinc_hoe').withWeight(10),
    LootEntry.of('kubejs:rusted_iron_hoe').withWeight(50),
    LootEntry.of('kubejs:copper_hoe').withWeight(10)
]

const HOES_POOR = [
    LootEntry.of('minecraft:wooden_hoe').withWeight(25),
    LootEntry.of('minecraft:stone_hoe').withWeight(75)
]

const POTTERY_SHERDS = [
    LootEntry.of('minecraft:blade_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:explorer_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:heartbreak_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:snort_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:friend_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:mourner_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:arms_up_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:prize_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:brewer_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:skull_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:heart_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:danger_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:burn_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:shelter_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:angler_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:howl_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:miner_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:archer_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:sheaf_pottery_sherd').withWeight(100),
    LootEntry.of('minecraft:plenty_pottery_sherd').withWeight(100)
]

const SMITHING_TEMPLATES = [
    LootEntry.of('minecraft:sentry_armor_trim_smithing_template').withWeight(100),
    LootEntry.of('minecraft:vex_armor_trim_smithing_template').withWeight(100),
    LootEntry.of('minecraft:coast_armor_trim_smithing_template').withWeight(100),
    LootEntry.of('minecraft:ward_armor_trim_smithing_template').withWeight(100),
    LootEntry.of('minecraft:snout_armor_trim_smithing_template').withWeight(100),
    LootEntry.of('minecraft:wayfinder_armor_trim_smithing_template').withWeight(100),
    LootEntry.of('minecraft:shaper_armor_trim_smithing_template').withWeight(100),
    LootEntry.of('minecraft:raiser_armor_trim_smithing_template').withWeight(100),
    LootEntry.of('minecraft:host_armor_trim_smithing_template').withWeight(100)
]

// Reassigned By The First Chest Modifier Each Reload Before Other Chest Tables Use It
let chestDarkAsh

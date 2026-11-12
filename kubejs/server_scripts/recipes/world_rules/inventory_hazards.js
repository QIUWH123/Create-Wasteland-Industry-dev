// priority: 9099

// Inventory Hazard Settings

ServerEvents.recipes(event => {
    event.recipes.cwi
        .inventory_hazard('#cwi:hot_items', 1)
        .interval(10)
        .damageType('minecraft:in_fire')
        .id('cwi:world/hot_items')
    event.recipes.cwi
        .toxin_exposure('#cwi:neurotoxin', 'clanginghowl:neurotoxin')
        .additionalInput('#cwi:neurotoxin_lv2')
        .additionalWeight(9)
        .interval(10)
        .retention(0.85)
        .scale(0.02)
        .threshold(1.5)
        .stateKey('neurotoxinAmount')
        .duration(11)
        .meleeChance(0.2)
        .meleeDuration(100)
        .strongMeleeChance(0.4)
        .strongMeleeDuration(200)
        .id('cwi:world/neurotoxin')
})

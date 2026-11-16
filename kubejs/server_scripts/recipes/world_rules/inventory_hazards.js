// priority: 9099

// Inventory Hazard Settings

CwiEvents.hazards(event => {
    event.hazard('cwi:world/hot_items')
        .damage(1)
        .interval(10)
        .damageType('minecraft:in_fire')
    event.inventory('#cwi:hot_items').hazard('cwi:world/hot_items')

    event.hazard('cwi:lead_poisoning')
        .effect('cwi:neurotoxin')
        .interval(10)
        .accumulation()
        .retention(0.85)
        .effectThresholds([1.5, 2.5, 4, 6])
        .stateKey('neurotoxinAmount')
    event.inventory('#cwi:neurotoxin').hazard('cwi:lead_poisoning', 0.02)
    event.inventory('#cwi:neurotoxin_lv2').hazard('cwi:lead_poisoning', 0.2)
    event.melee('#cwi:neurotoxin').hazard('cwi:lead_poisoning', 0.8).chance(0.2)
})

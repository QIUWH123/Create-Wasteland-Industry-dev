// priority: 4799

const hasAccessories = Platform.isLoaded('accessories')
const hasAdAstra = Platform.isLoaded('ad_astra')
const hasBiomancy = Platform.isLoaded('biomancy')
const hasClangingHowl = Platform.isLoaded('clanginghowl')

// ItemTagRemoval
ServerEvents.tags('item', event => {
    if (hasAccessories) event.removeAll('accessories:back')
    if (hasAdAstra) {
        event.removeAll('ad_astra:iron_plates')
        event.removeAll('ad_astra:iron_rods')
        event.removeAll('ad_astra:steel_blocks')
        event.removeAll('ad_astra:steel_ingots')
        event.removeAll('ad_astra:steel_nuggets')
        event.removeAll('ad_astra:steel_rods')
        event.removeAll('ad_astra:steel_plates')
    }
    event.removeAll('tfmg:spools')
    event.removeAll('ae2:quartz_sword')
    event.removeAll('ae2:quartz_axe')
    event.removeAll('ae2:quartz_pickaxe')
    event.removeAll('ae2:quartz_shovel')
    event.removeAll('ae2:quartz_hoe')
    event.removeAll('ae2:quartz_wrench')
    event.removeAll('create:crushed_raw_materials')
    event.removeAll('ae2:metal_ingots')
    event.removeAll('create:create_ingots')
    event.removeAll('vintageimprovements:small_springs')
    event.removeAll('vintageimprovements:springs')
    event.removeAll('createaddition:spools')
    event.removeAll('createmetallurgy:graphite_molds')
})

// BlockTagRemoval
ServerEvents.tags('block', event => {
    if (hasAdAstra) event.removeAll('ad_astra:steel_blocks')
})

// FluidTagRemoval
ServerEvents.tags('fluid', event => {
    event.removeAll('tfmg:blast_stove_fuel')
    if (hasAdAstra) event.removeAll('ad_astra:oil')
    event.removeAll('create:bottomless/deny')
    event.add('tfmg:gasoline', ['kubejs:gasoline'])
    event.add('tfmg:diesel', ['kubejs:diesel'])
    event.add('tfmg:naphtha', ['kubejs:naphtha'])
    event.add('tfmg:kerosene', ['kubejs:kerosene'])
    event.add('tfmg:lpg', ['kubejs:lpg'])
    event.add('tfmg:blast_stove_fuel', ['kubejs:creosote'])
    event.add('tfmg:crude_oil', ['tfmg:crude_oil'])
    event.add('tfmg:heavy_oil', ['tfmg:heavy_oil'])
    event.removeAll('c:water')
    event.removeAll('minecraft:water')
})

// Gas Profiles And Machine Phase Tags Are Separate
ServerEvents.tags('fluid', event => {
    event.add('cwi:gases', ['ratatouille:bio_gas', 'ratatouille:flowing_bio_gas'])
})

// priority: 4900

ServerEvents.tags('item', event => {
// No Gravity Items Tag

    event.add(
        'cwi:no_gravity_items',
        Platform.isLoaded('clanginghowl')
            ? ['clanginghowl:extraterrestrial_energy_crystal', 'minecraft:nether_star']
            : ['minecraft:nether_star']
    )
})

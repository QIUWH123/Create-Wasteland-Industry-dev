// priority: 7600

CwiEvents.blockRegistration(event => {
    const blocksAndItems = []
    if (Platform.isLoaded('nomansland') && String(Platform.getInfo('nomansland').getVersion()) === '1.6.3') {
        blocksAndItems.push('nomansland:gravel_path')
    }
    blocksAndItems.forEach(id => event.prevent(id))

    const itemsOnly = []
    itemsOnly.forEach(id => event.preventItem(id))

    const blocksOnly = []
    blocksOnly.forEach(id => event.preventBlock(id))
})

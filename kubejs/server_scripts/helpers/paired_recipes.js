// priority: 9700

function addStoragePair(event, bigItem, smallItem, count) {
    const smallStack = count + 'x ' + smallItem
    event.shapeless(Item.of(bigItem), [smallStack])
    event.shapeless(Item.of(smallStack), [bigItem])
}

function slabPair(event, type, block, slab) {
    event.shaped(`6x ${slab}`, ['AAA'], { A: block })
    if (type == 'stone') event.stonecutting(`2x ${slab}`, block)
    if (type == 'wood') event.recipes.create.cutting(`2x ${slab}`, block)
}

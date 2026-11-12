// priority: 10000

// Expose Startup Material Lookups In The Client Script Scope
function ingot(material, count) {
    return global.materialValue(material, 'ingot', count)
}

function nugget(material, count) {
    return global.materialValue(material, 'nugget', count)
}

function sheet(material, count) {
    return global.materialValue(material, 'sheet', count)
}

function rod(material, count) {
    return global.materialValue(material, 'rod', count)
}

function wire(material, count) {
    return global.materialValue(material, 'wire', count)
}

function spring(material, count) {
    return global.materialValue(material, 'spring', count)
}

function powder(material, count) {
    return global.materialValue(material, 'powder', count)
}

function block(material, count) {
    return global.materialValue(material, 'block', count)
}

function molten(material, amount) {
    return global.materialValue(material, 'fluid', amount)
}

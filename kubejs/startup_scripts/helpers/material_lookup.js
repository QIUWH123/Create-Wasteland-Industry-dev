// priority: 9700

// Resolve IDs Lazily Without Looking Up Registries During Startup
global.materialValue = (materialId, form, quantity) => {
    const materials = global.materialTypes
    if (typeof materialId !== 'string' || !materials || !Object.prototype.hasOwnProperty.call(materials, materialId)) {
        throw new Error(`Unknown material '${materialId}' for form '${form}'; check global.materialTypes`)
    }

    const material = materials[materialId]
    const id = form === 'fluid' ? material.fluid : material.items && material.items[form]
    if (typeof id !== 'string' || !id) {
        throw new Error(`Material '${materialId}' has no '${form}' form in global.materialTypes`)
    }

    const count = quantity === undefined && form !== 'fluid' ? 1 : quantity
    if (typeof count !== 'number' || !Number.isSafeInteger(count) || count <= 0) {
        throw new Error(`Material '${materialId}' form '${form}' requires a positive integer quantity`)
    }

    return form === 'fluid' || count !== 1 ? `${count}x ${id}` : id
}

// Expose Material Forms In The Startup Script Scope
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

// priority: 8200

ServerEvents.recipes(event => {
// Shaped

    event.shaped('tfmg:cast_iron_mechanical_pump', ['ABC'], {
        A: 'kubejs:andesite_bearing',
        B: 'tfmg:cast_iron_pipe',
        C: 'create:propeller'
    })

    event.shaped('tfmg:steel_mechanical_pump', ['ABC'], {
        A: 'kubejs:steel_bearing',
        B: 'tfmg:steel_pipe',
        C: 'create:propeller'
    })

    event.shaped('tfmg:aluminum_mechanical_pump', ['ABC'], {
        A: 'kubejs:steel_bearing',
        B: 'tfmg:aluminum_pipe',
        C: 'create:propeller'
    })

    event.shaped('tfmg:plastic_mechanical_pump', ['ABC'], {
        A: 'kubejs:steel_bearing',
        B: 'tfmg:plastic_pipe',
        C: 'create:propeller'
    })
})

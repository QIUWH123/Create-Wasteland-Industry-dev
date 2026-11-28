StartupEvents.registry('block', event => {
    const materials = ['brass', 'cast_iron', 'lead', 'steel', 'zinc']

    materials.forEach(material => {
        const textures = `kubejs:block/pipes/${material}`

        event.create(`${material}_fluid_pipe`, 'fluid_pipe')
            .replaceTexture('pipe', `${textures}/pipes`)
            .replaceTexture('pipe_connected', `${textures}/pipes_connected`)
            .replaceTexture('glass', `${textures}/glass_fluid_pipe`)

        event.create(`${material}_mechanical_pump`, 'mechanical_pump')
            .replaceTexture('pipe', `${textures}/pipes`)
            .replaceTexture('pump', `${textures}/pump`)

        event.create(`${material}_smart_pipe`, 'smart_pipe')
            .replaceTexture('pipe', `${textures}/pipes`)
            .replaceTexture('smart_pipe_1', `${textures}/smart_pipe_1`)
            .replaceTexture('smart_pipe_2', `${textures}/smart_pipe_2`)
    })
})

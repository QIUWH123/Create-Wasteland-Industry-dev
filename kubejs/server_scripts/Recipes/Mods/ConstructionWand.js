if (Platform.isLoaded('constructionwand')) {
ServerEvents.recipes(event => {

    event.shaped(
        'constructionwand:infinity_wand',
        [
            ' DA',
            ' BD',
            'C  '
        ],
        {
            A: 'kubejs:integrated_electron_tube',
            B: 'kubejs:quality_tool_handle',
            C: 'create:polished_rose_quartz',
            D: 'create:mechanical_arm'
        }
    )

    event.shaped(
        'constructionwand:diamond_wand',
        [
            ' DA',
            ' BD',
            'C  '
        ],
          {
            A: 'kubejs:andesite_bearing',
            B: 'kubejs:quality_tool_handle',
            C: ingot('andesite_alloy'),
            D: 'kubejs:andesite_machine'
        }
    )

    event.shaped(
        'constructionwand:core_destruction',
        [
            'BAB',
            'ACA',
            'BAB'
        ],
        {
            A: sheet('gold'),
            B: sheet('brass'),
            C: 'create:polished_rose_quartz'
        }
    )

    event.shaped(
        'constructionwand:core_angel',
        [
            'BAB',
            'ACA',
            'BAB'
        ],
        {
            A: sheet('gold'),
            B: sheet('brass'),
            C: ingot('diamond')
        }
    )

})
}

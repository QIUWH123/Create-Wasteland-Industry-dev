// priority: 9698

ServerEvents.recipes(event => {
// Curving
    event.recipes.vintageimprovements.curving(['kubejs:clay_ingot_mold'], 'kubejs:clay_disk').itemAsHead(ingot('iron'))
    event.recipes.vintageimprovements
        .curving(['kubejs:clay_nugget_mold'], 'kubejs:clay_disk')
        .itemAsHead(nugget('iron'))
    event.recipes.vintageimprovements.curving(['kubejs:clay_sheet_mold'], 'kubejs:clay_disk').itemAsHead(sheet('iron'))
    event.recipes.vintageimprovements.curving(['kubejs:clay_rod_mold'], 'kubejs:clay_disk').itemAsHead(rod('iron'))
})

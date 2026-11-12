// priority: 8200

// Const Potions = [
// {Id: 'sweetcord_beer', Color: 0xE3C16F, Effect: {Id: 'minecraft:haste', Duration: 2400, Amplifier: 0}},
// {Id: 'apple_cidar', Color: 0xD4A373, Effect: {Id: 'minecraft:slow_falling', Duration: 2400, Amplifier: 0}},
// {Id: 'carrot_ale', Color: 0xE58E26, Effect: {Id: 'minecraft:night_vision', Duration: 2400, Amplifier: 0}},
// {Id: 'berry_wine', Color: 0x8B1A3A, Effect: {Id: 'minecraft:speed', Duration: 2400, Amplifier: 0}},
// {Id: 'wheat_kvas', Color: 0xC2A878, Effect: {Id: 'minecraft:jump_boost', Duration: 2400, Amplifier: 0}},
// {Id: 'sake', Color: 0xF5F5E6, Effect: {Id: 'kubejs:reach', Duration: 2400, Amplifier: 0}}
// ]
// StartupEvents.registry('item', Event => {
// potions.forEach(Potions => {
// Const ItemID = potions.id
// Const Effect = potions.effect
// event.create(itemID)
// .MaxStackSize(16)
// .UseAnimation('drink')
// .Food(Food => {Food
// .Effect(effect.id, effect.duration, effect.amplifier, 1)
// .AlwaysEdible()
// .Eaten(Ctx => {
// ctx.player.Give('minecraft:glass_bottle')
// })
// })
// .Texture(`kubejs:item/drinks/${itemID}`)
// .Tooltip(Text.translate(`item.kubejs.${itemID}.tooltip`))
// })
// })
// StartupEvents.registry('fluid', Event => {
// potions.forEach(Potions => {
// event.create(potions.id)
// .ThinTexture(potions.color)
// .NoBlock()
// })
// })

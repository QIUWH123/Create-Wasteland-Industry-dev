// priority: 9200

// Clanging Howl Is Optional In This Instance. Keep The Interaction Dormant
// Unless The Item/Effect Provider Is Actually Loaded.
if (Platform.isLoaded('clanginghowl')) {
    const industrialWrenchId = 'clanginghowl:industrial_adjustable_wrench'
    let hasIndustrialWrench = false
    try {
        hasIndustrialWrench = Item.exists(industrialWrenchId)
    } catch (error) {
        hasIndustrialWrench = false
    }
    const hasCreateAddition = Platform.isLoaded('createaddition')

    EntityEvents.hurt(event => {
        const { entity, source } = event
        const player = source.getPlayer()
        if (!player) return

        const item = player.mainHandItem
        const isIndustrialWrench = hasIndustrialWrench && item.id === industrialWrenchId
        if (!isIndustrialWrench) return

        const level = entity.level

        if (isIndustrialWrench) {
            if (hasCreateAddition) {
                entity.potionEffects.add('createaddition:shocking', 30, 0, true, true)
            }
            level.playSound(
                null,
                entity.x,
                entity.y + entity.getBbHeight() / 2,
                entity.z,
                'clanginghowl:electric_shock',
                'players',
                0.5,
                2
            )
            level.sendParticles(
                'minecraft:electric_spark',
                entity.x,
                entity.y + entity.getBbHeight() / 2,
                entity.z,
                5,
                0.4,
                0.3,
                0.4,
                0
            )
            if (Platform.isLoaded('create_rns')) {
                level.sendParticles(
                    'create_rns:stabilizing_resonance',
                    entity.x,
                    entity.y + entity.getBbHeight() / 2 - 1,
                    entity.z,
                    5,
                    0.4,
                    0.3,
                    0.4,
                    0
                )
            }
        }
    })
}

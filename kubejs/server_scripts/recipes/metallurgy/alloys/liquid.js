// priority: 9686

ServerEvents.recipes(event => {
// Alloying Recipes
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('electrum', 40)), [Fluid(molten('gold', 30)), Fluid(molten('silver', 10))])
        .processingTime(4)
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('constantan', 40)), [Fluid(molten('copper', 30)), Fluid(molten('nickel', 10))])
        .processingTime(4)
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('bronze', 50)), [Fluid(molten('copper', 40)), Fluid(molten('tin', 10))])
        .processingTime(5)
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('brass', 20)), [Fluid(molten('copper', 10)), Fluid(molten('zinc', 10))])
        .processingTime(2)

    event.recipes.createmetallurgy
        .alloying(Fluid(molten('electrum', 40)), [Fluid(molten('gold', 30)), Fluid(molten('silver', 10))])
        .processingTime(4)
        .heated()
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('constantan', 40)), [Fluid(molten('copper', 30)), Fluid(molten('nickel', 10))])
        .processingTime(4)
        .heated()
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('bronze', 50)), [Fluid(molten('copper', 40)), Fluid(molten('tin', 10))])
        .processingTime(5)
        .heated()
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('brass', 20)), [Fluid(molten('copper', 10)), Fluid(molten('zinc', 10))])
        .processingTime(2)
        .heated()

    event.recipes.createmetallurgy
        .alloying(Fluid(molten('electrum', 40)), [Fluid(molten('gold', 30)), Fluid(molten('silver', 10))])
        .processingTime(4)
        .superheated()
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('constantan', 40)), [Fluid(molten('copper', 30)), Fluid(molten('nickel', 10))])
        .processingTime(4)
        .superheated()
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('bronze', 50)), [Fluid(molten('copper', 40)), Fluid(molten('tin', 10))])
        .processingTime(5)
        .superheated()
    event.recipes.createmetallurgy
        .alloying(Fluid(molten('brass', 20)), [Fluid(molten('copper', 10)), Fluid(molten('zinc', 10))])
        .processingTime(2)
        .superheated()
})

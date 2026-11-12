// priority: 9686

ServerEvents.recipes(event => {
// Alloying Recipes
    event.recipes.createmetallurgy
        .alloying(molten('electrum', 40), [molten('gold', 30), molten('silver', 10)])
        .processingTime(4)
    event.recipes.createmetallurgy
        .alloying(molten('constantan', 40), [molten('copper', 30), molten('nickel', 10)])
        .processingTime(4)
    event.recipes.createmetallurgy
        .alloying(molten('bronze', 50), [molten('copper', 40), molten('tin', 10)])
        .processingTime(5)
    event.recipes.createmetallurgy
        .alloying(molten('brass', 20), [molten('copper', 10), molten('zinc', 10)])
        .processingTime(2)

    event.recipes.createmetallurgy
        .alloying(molten('electrum', 40), [molten('gold', 30), molten('silver', 10)])
        .processingTime(4)
        .heated()
    event.recipes.createmetallurgy
        .alloying(molten('constantan', 40), [molten('copper', 30), molten('nickel', 10)])
        .processingTime(4)
        .heated()
    event.recipes.createmetallurgy
        .alloying(molten('bronze', 50), [molten('copper', 40), molten('tin', 10)])
        .processingTime(5)
        .heated()
    event.recipes.createmetallurgy
        .alloying(molten('brass', 20), [molten('copper', 10), molten('zinc', 10)])
        .processingTime(2)
        .heated()

    event.recipes.createmetallurgy
        .alloying(molten('electrum', 40), [molten('gold', 30), molten('silver', 10)])
        .processingTime(4)
        .superheated()
    event.recipes.createmetallurgy
        .alloying(molten('constantan', 40), [molten('copper', 30), molten('nickel', 10)])
        .processingTime(4)
        .superheated()
    event.recipes.createmetallurgy
        .alloying(molten('bronze', 50), [molten('copper', 40), molten('tin', 10)])
        .processingTime(5)
        .superheated()
    event.recipes.createmetallurgy
        .alloying(molten('brass', 20), [molten('copper', 10), molten('zinc', 10)])
        .processingTime(2)
        .superheated()
})

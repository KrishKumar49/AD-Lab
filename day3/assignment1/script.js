const product_catalog = []

item1 = {
    name: "Laptop",
    model: "Lenovo",
    cost: 500000,
    quantity: 5
}

item2 = {
    name: "mobile",
    model: "poco",
    cost: 50000,
    quantity: 5
}

item3 = {
    name: "tablet",
    model: "samsung",
    cost: 20000,
    quantity: 5
}

product_catalog.push(item1, item2, item3)

console.log(product_catalog)

console.log(item3.quantity)
item3.quantity += 3
console.log(item3.quantity)
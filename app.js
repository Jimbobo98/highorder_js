const products = [
    { name: "Smartphone", price: 800, category: "electronics" },
    { name: "Headphones", price: 150, category: "electronics" },
    { name: "Coffee Maker", price: 100, category: "home appliances" },
    { name: "Blender", price: 250, category: "home appliances" },
    { name: "Laptop", price: 1200, category: "electronics" },
    { name: "T-shirt", price: 50, category: "clothing" },
    { name: "Sneakers", price: 300, category: "clothing" }
  ];


const prices = products.map(e => e.price)
const productNames = products.map(e => e.name )  

const electronics = products.filter(e => e.category === "electronics").map(e => e.name)

const cheapSkate =  products.filter(e => e.price<200)
const highballer = products.filter(e => e.price>1000)

const fullPrice = products.reduce((acc, e)=>{
    return acc + e.price;
},0);


console.log(prices, productNames, electronics, cheapSkate, highballer, fullPrice)
// console.log(productNames)
// console.log(electronics)
// console.log(cheapSkate)
// console.log(highballer)
// console.log(fullPrice) 
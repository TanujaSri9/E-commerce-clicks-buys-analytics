const products = [
{
id:1,
name:"Nike Shoes",
price:"₹2,499",
category:"Fashion",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
},
{
id:2,
name:"Luxury Watch",
price:"₹3,999",
category:"Accessories",
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
},
{
id:3,
name:"Winter Jacket",
price:"₹1,899",
category:"Fashion",
image:"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500"
},
{
id:4,
name:"Headphones",
price:"₹2,999",
category:"Electronics",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
},
{
id:5,
name:"Travel Bag",
price:"₹1,499",
category:"Accessories",
image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
},
{
id:6,
name:"Sunglasses",
price:"₹999",
category:"Accessories",
image:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500"
},
{
id:7,
name:"Smartphone",
price:"₹18,999",
category:"Electronics",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
},
{
id:8,
name:"Backpack",
price:"₹1,799",
category:"Accessories",
image:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500"
},
{
id:9,
name:"Gaming Mouse",
price:"₹1,299",
category:"Electronics",
image:"https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=500"
},
{
id:10,
name:"Keyboard",
price:"₹2,199",
category:"Electronics",
image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
},
{
id:11,
name:"Casual Shoes",
price:"₹2,099",
category:"Fashion",
image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500"
},
{
id:12,
name:"T-Shirt",
price:"₹799",
category:"Fashion",
image:"https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500"
}
];

const productGrid = document.getElementById("productGrid");
const mostBoughtGrid = document.getElementById("mostBoughtGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

let clickCounts = JSON.parse(localStorage.getItem("clickCounts")) || {};
let buyCounts = JSON.parse(localStorage.getItem("buyCounts")) || {};

let currentCategory = "All";
let currentSearch = "";

function saveData(){
localStorage.setItem("clickCounts", JSON.stringify(clickCounts));
localStorage.setItem("buyCounts", JSON.stringify(buyCounts));
}

function getFilteredProducts(){

let filtered = [...products];

filtered = filtered.filter(product =>
product.name.toLowerCase().includes(currentSearch.toLowerCase())
);

if(currentCategory !== "All"){
filtered = filtered.filter(product =>
product.category === currentCategory
);
}

filtered.sort((a,b)=>
(clickCounts[b.id] || 0) - (clickCounts[a.id] || 0)
);

return filtered;
}

function displayProducts(){

productGrid.innerHTML = "";

const filteredProducts = getFilteredProducts();

if(filteredProducts.length === 0){
productGrid.innerHTML = "<p>No products found.</p>";
return;
}

filteredProducts.forEach(product => {

const card = document.createElement("div");
card.classList.add("card");

card.innerHTML = `
<img src="${product.image}" alt="${product.name}" class="product-img">
<h3>${product.name}</h3>
<p>${product.price}</p>
<button class="buy-btn">Buy Now</button>
`;

card.querySelector(".product-img").addEventListener("click", () => {

clickCounts[product.id] = (clickCounts[product.id] || 0) + 1;

saveData();

window.open("graph.html","_blank","width=1100,height=750");

displayProducts();
displayMostBought();
});

card.querySelector(".buy-btn").addEventListener("click", (e) => {

e.stopPropagation();

clickCounts[product.id] = (clickCounts[product.id] || 0) + 1;
buyCounts[product.id] = (buyCounts[product.id] || 0) + 1;

saveData();

window.open("graph.html","_blank","width=1100,height=750");

displayProducts();
displayMostBought();
});

productGrid.appendChild(card);

});
}

function displayMostBought(){

mostBoughtGrid.innerHTML = "";

const boughtProducts = [...products]
.filter(product => (buyCounts[product.id] || 0) > 0)
.sort((a,b)=>
(buyCounts[b.id] || 0) - (buyCounts[a.id] || 0)
)
.slice(0,4);

if(boughtProducts.length === 0){
mostBoughtGrid.innerHTML = "<p>No purchases yet.</p>";
return;
}

boughtProducts.forEach(product => {

const card = document.createElement("div");
card.classList.add("card");

card.innerHTML = `
<img src="${product.image}" alt="${product.name}">
<h3>${product.name}</h3>
<p>Bought: ${buyCounts[product.id]}</p>
`;

mostBoughtGrid.appendChild(card);

});
}

searchInput.addEventListener("input", (e)=>{
currentSearch = e.target.value;
displayProducts();
});

filterButtons.forEach(button => {
button.addEventListener("click", ()=>{

filterButtons.forEach(btn => btn.classList.remove("active"));
button.classList.add("active");

currentCategory = button.textContent;
displayProducts();

});
});

displayProducts();
displayMostBought();
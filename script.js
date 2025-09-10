// JS fallback to demo what the Liquid loop would output
const products = [
  { title: "Ice Cream Cone", price: "$5.00" },
  { title: "Sundae",        price: "$7.00" },
  { title: "Milkshake",     price: "$6.00" }
];

const list = document.getElementById("product-list");

products.forEach(p => {
  const li = document.createElement("li");
  li.className = "product";
  li.innerHTML = `
    <h2 class="product-title">${p.title}</h2>
    <p class="product-price">Price: ${p.price}</p>
  `;
  list.appendChild(li);
});

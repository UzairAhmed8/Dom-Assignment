let exp = 0, sales = 0, prof = 0;
const expDiv = document.getElementById("expenses");
const salesDiv = document.getElementById("sales");
const profDiv = document.getElementById("profit");
const res = document.getElementById("result");

function makeCard(type, title, price, info) {
  const card = document.createElement("div");
  card.className = `card ${type}`;
  card.innerHTML = `<h3>${title}</h3><p>Price: $${price}</p><p>${info}</p>`;
  res.appendChild(card);
}

document.getElementById("buy").onclick = () => {
  const name = document.getElementById("name").value;
  const price = parseFloat(document.getElementById("price").value);
  const desc = document.getElementById("desc").value;
  if(!name || isNaN(price)) return alert("Please enter valid details!");
  exp += price;
  expDiv.textContent = `Expenses: $${exp}`;
  makeCard("red", `Bought: ${name}`, price, desc);
};

document.getElementById("sell").onclick = () => {
  const name = document.getElementById("name").value;
  const price = parseFloat(document.getElementById("price").value);
  const desc = document.getElementById("desc").value;
  if(!name || isNaN(price)) return alert("Please enter valid details!");
  const profit = price * 0.2, sellPrice = price + profit;
  sales += sellPrice; prof += profit;
  salesDiv.textContent = `Sales: $${sales}`;
  profDiv.textContent = `Profit: $${prof}`;
  makeCard("green", `Sold: ${name}`, sellPrice, `Profit: $${profit}`);
};
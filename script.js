// Get DOM elements
const expDiv = document.getElementById("expenses");
const salesDiv = document.getElementById("sales");
const profDiv = document.getElementById("profit");
const resultDiv = document.getElementById("result");

const buyBtn = document.getElementById("buy");
const sellBtn = document.getElementById("sell");

let expenses = 0;
let sales = 0;
let profit = 0;

// Function to create a card
function makeCard(color, title, price, desc) {
  const card = document.createElement("div");
  card.style.backgroundColor = color;
  card.style.color = "white";
  card.style.padding = "10px";
  card.style.margin = "10px 0";
  card.style.borderRadius = "5px";

  card.innerHTML = `
    <strong>${title}</strong><br>
    Price: $${price}<br>
    ${desc ? desc : ""}
  `;
  resultDiv.prepend(card);
}

// BUY button click
buyBtn.onclick = () => {
  const name = document.getElementById("name").value.trim();
  const price = parseFloat(document.getElementById("price").value);
  const desc = document.getElementById("desc").value.trim();

  if (!name || isNaN(price)) return alert("Please enter valid details!");

  expenses += price; // increase total expenses
  expDiv.textContent = `Expenses: $${expenses}`;
  
  makeCard("red", `Bought: ${name}`, price, desc);
};

// SELL button click
sellBtn.onclick = () => {
  const name = document.getElementById("name").value.trim();
  const price = parseFloat(document.getElementById("price").value);
  const desc = document.getElementById("desc").value.trim();

  if (!name || isNaN(price)) return alert("Please enter valid details!");

  sales += price;  // increase total sales
  profit += price; // (no cost deduction, as per your request)

  salesDiv.textContent = `Sales: $${sales}`;
  profDiv.textContent = `Profit: $${profit}`;
  
  makeCard("green", `Sold: ${name}`, price, desc);
};

document.getElementById("sell").onclick = () => {
  const name = document.getElementById("name").value;
  const sellPrice = parseFloat(document.getElementById("price").value); // actual selling price entered by user
  const desc = document.getElementById("desc").value;
  if (!name || isNaN(sellPrice)) return alert("Please enter valid details!");

  // If you have an expense recorded for this item:
  const cost = exp; // Or look up actual cost if tracking per item
  const profit = sellPrice - cost;

  sales += sellPrice;
  prof += profit;

  salesDiv.textContent = `Sales: $${sales}`;
  profDiv.textContent = `Profit: $${prof}`;
  makeCard("green", `Sold: ${name}`, sellPrice, `Profit: $${profit}`);
};

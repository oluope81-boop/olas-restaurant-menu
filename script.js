document.getElementById("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const order = {
    foodItem: document.getElementById("foodItem").value,
    quantity: document.getElementById("quantity").value,
    delivery: document.querySelector("input[name='delivery']:checked").value,
    payment: document.getElementById("payment").value
  };

  const response = await fetch("/order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  });

  const result = await response.json();
  document.getElementById("message").innerText = result.message;
});
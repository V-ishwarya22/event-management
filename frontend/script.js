const form = document.getElementById("eventForm");
const eventCards = document.querySelectorAll(".event-card");
const quantityInput = document.getElementById("quantity");
const totalDisplay = document.getElementById("total");

let selectedEvent = null;
let eventPrice = 0;

// Event card click
eventCards.forEach(card => {
  card.addEventListener("click", () => {
    eventCards.forEach(c => c.style.border = "2px solid #ddd");
    card.style.border = "3px solid #6a89cc";

    selectedEvent = card.dataset.event;
    eventPrice = parseInt(card.dataset.price);

    updateTotal();
  });
});

// Update total amount
function updateTotal() {
  const qty = parseInt(quantityInput.value) || 0;
  totalDisplay.textContent = qty * eventPrice;
}

// Quantity input listener
quantityInput.addEventListener("input", updateTotal);

// Form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!selectedEvent) {
    alert("Please select an event!");
    return;
  }

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const quantity = parseInt(quantityInput.value);
  const total = parseInt(totalDisplay.textContent);

  const data = { name, email, phone, event: selectedEvent, quantity, total };

  try {
    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (res.status === 200) {
      // Success
      alert(result.message);

      // Confetti
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });

      // Reset form
      form.reset();
      totalDisplay.textContent = 0;
      eventCards.forEach(c => c.style.border = "2px solid #ddd");
      selectedEvent = null;
      eventPrice = 0;
    } else {
      alert("Server error! Try again.");
    }
  } catch (err) {
    console.log(err);
    alert("Server error! Make sure backend is running.");
  }
});
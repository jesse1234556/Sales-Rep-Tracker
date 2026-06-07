let data = {
  doors: 0,
  quotes: 0,
  sales: 0
};

// Load from localStorage
function loadData() {
  const saved = localStorage.getItem("field_tracker");
  if (saved) {
    data = JSON.parse(saved);
  }
  updateUI();
}

// Save to localStorage
function saveData() {
  localStorage.setItem("field_tracker", JSON.stringify(data));
}

// Update screen
function updateUI() {
  document.getElementById("doors").innerText = data.doors;
  document.getElementById("quotes").innerText = data.quotes;
  document.getElementById("sales").innerText = data.sales;
}

// Change counters
function change(type, amount) {
  data[type] += amount;

  if (data[type] < 0) data[type] = 0;

  saveData();
  updateUI();
}

// Reset all counters
function resetAll() {
  const confirmReset = confirm("Reset all counters?");
  if (!confirmReset) return;

  data = {
    doors: 0,
    quotes: 0,
    sales: 0
  };

  saveData();
  updateUI();
}

// Init
loadData();
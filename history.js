function loadHistory() {
  let history = JSON.parse(localStorage.getItem("conversions")) || [];
  const historyList = document.getElementById("historyList");

  if (history.length === 0) {
    historyList.innerHTML = "<p>No history found.</p>";
    return;
  }

  historyList.innerHTML = history.map(item => `
    <div class="border rounded p-2 mb-2">
      <strong>Decimal:</strong> ${item.decimal}<br>
      <strong>Binary:</strong> ${item.binary}<br>
      <strong>Octal:</strong> ${item.octal}<br>
      <strong>Hexadecimal:</strong> ${item.hex}
    </div>
  `).join("");
}

function clearHistory() {
  localStorage.removeItem("conversions");
  location.reload();
}

window.onload = loadHistory;

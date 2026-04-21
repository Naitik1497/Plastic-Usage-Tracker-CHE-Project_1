let entries = JSON.parse(localStorage.getItem("plasticEntries")) || [];

function addEntry() {
  const date = document.getElementById("date").value;
  const amount = document.getElementById("amount").value;
  const note = document.getElementById("note").value.trim();

  if (!date || !amount) {
    alert("Please enter both date and amount.");
    return;
  }

  entries.push({
    date: date,
    amount: Number(amount),
    note: note || "No note"
  });

  localStorage.setItem("plasticEntries", JSON.stringify(entries));

  document.getElementById("date").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("note").value = "";

  updateUI();
}

function getStartOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff));
}

function updateUI() {
  const historyTable = document.getElementById("historyTable");
  historyTable.innerHTML = "";

  const today = new Date();
  const startOfWeek = getStartOfWeek(today);
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  let weeklyTotal = 0;
  let monthlyTotal = 0;

  entries.forEach(entry => {
    const entryDate = new Date(entry.date);

    if (entryDate >= startOfWeek && entryDate <= today) {
      weeklyTotal += entry.amount;
    }

    if (entryDate >= startOfMonth && entryDate <= today) {
      monthlyTotal += entry.amount;
    }

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.date}</td>
      <td>${entry.amount} g</td>
      <td>${entry.note}</td>
    `;
    historyTable.appendChild(row);
  });

  document.getElementById("weeklyTotal").innerText = weeklyTotal + " g";
  document.getElementById("monthlyTotal").innerText = monthlyTotal + " g";

  const average = entries.length > 0
    ? (entries.reduce((sum, item) => sum + item.amount, 0) / entries.length).toFixed(2)
    : 0;

  document.getElementById("averageUsage").innerText = average + " g";

  const weeklyTarget = 500;
  const monthlyTarget = 2000;

  const weeklyPercent = Math.min((weeklyTotal / weeklyTarget) * 100, 100);
  const monthlyPercent = Math.min((monthlyTotal / monthlyTarget) * 100, 100);

  document.getElementById("weeklyProgress").style.width = weeklyPercent + "%";
  document.getElementById("monthlyProgress").style.width = monthlyPercent + "%";

  updateTips(weeklyTotal, monthlyTotal);
}

function updateTips(weeklyTotal, monthlyTotal) {
  const tipsList = document.getElementById("tipsList");
  tipsList.innerHTML = "";

  let tips = [];

  if (weeklyTotal <= 250) {
    tips = [
      "Great job! Keep using reusable items.",
      "Continue carrying your own water bottle.",
      "Avoid unnecessary plastic packaging."
    ];
  } else if (weeklyTotal <= 500) {
    tips = [
      "Try replacing plastic bags with cloth bags.",
      "Use steel lunch boxes and bottles.",
      "Reduce packaged snacks and drinks."
    ];
  } else {
    tips = [
      "Your plastic use is high this week.",
      "Focus on avoiding single-use items.",
      "Start tracking where most plastic comes from.",
      "Use reusable and refillable products."
    ];
  }

  if (monthlyTotal > 1500) {
    tips.push("Plan a weekly plastic reduction goal.");
  }

  tips.forEach(tip => {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsList.appendChild(li);
  });
}

updateUI();
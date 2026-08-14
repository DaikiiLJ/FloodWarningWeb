const STORAGE_KEY = "marilaoFloodHistory";
let history = loadHistory();

function loadHistory() {
    try {
        const savedHistory = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(savedHistory) ? savedHistory : [];
    } catch (error) {
        return [];
    }
}

function saveHistory() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

function renderHistory() {
    const historyDiv = document.getElementById("history");

    if (!historyDiv) return;

    if (history.length === 0) {
        historyDiv.innerHTML = "<li>No previous records yet.</li>";
        return;
    }

    historyDiv.innerHTML = history
        .slice()
        .reverse()
        .map((entry) => `<li>${entry}</li>`)
        .join("");
}

function clearHistory() {
    history = [];
    localStorage.removeItem(STORAGE_KEY);
    renderHistory();
}

function checkWaterLevel() {
    let level = (Math.random() * 5).toFixed(2);
    let statusDiv = document.getElementById("status");
    let dateTime = new Date().toLocaleString();

    if (level > 3) {
        statusDiv.innerHTML = `Water Level: ${level}m ⚠️ Flood Warning!`;
        statusDiv.className = "warning";
        showAlert(`Flood Warning! Water level is ${level}m`, "warning");
    } else {
        statusDiv.innerHTML = `Water Level: ${level}m ✅ Safe`;
        statusDiv.className = "safe";
    }

    const record = `Water Level: ${level}m on ${dateTime}`;
    history.push(record);
    saveHistory();
    renderHistory();
}

function showAlert(message, type = "info") {
    const notificationDiv = document.createElement("div");
    notificationDiv.className = `notification notification-${type}`;
    notificationDiv.textContent = message;
    notificationDiv.style.position = "fixed";
    notificationDiv.style.top = "20px";
    notificationDiv.style.right = "20px";
    notificationDiv.style.padding = "16px 20px";
    notificationDiv.style.borderRadius = "8px";
    notificationDiv.style.fontWeight = "500";
    notificationDiv.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.15)";
    notificationDiv.style.zIndex = "9999";
    notificationDiv.style.maxWidth = "350px";
    notificationDiv.style.wordWrap = "break-word";
    notificationDiv.style.animation = "slideInNotification 0.3s ease-in-out";

    if (type === "warning") {
        notificationDiv.style.backgroundColor = "#ffa500";
        notificationDiv.style.color = "#ffffff";
    } else if (type === "error") {
        notificationDiv.style.backgroundColor = "#f44336";
        notificationDiv.style.color = "#ffffff";
    } else {
        notificationDiv.style.backgroundColor = "#4caf50";
        notificationDiv.style.color = "#ffffff";
    }

    document.body.appendChild(notificationDiv);

    setTimeout(() => {
        notificationDiv.style.animation = "slideOutNotification 0.3s ease-in-out forwards";
        setTimeout(() => notificationDiv.remove(), 300);
    }, 5000);
}

document.addEventListener("DOMContentLoaded", renderHistory);

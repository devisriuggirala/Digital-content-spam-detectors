// sentinel.js

// Scroll to dashboard
function scrollToDashboard() {
    document.getElementById("dashboard-header").scrollIntoView({ behavior: 'smooth' });
}

// Toggle chatbot window
function toggleChat() {
    const cw = document.getElementById("chatWindow");
    cw.style.display = (cw.style.display === "none" || cw.style.display === "") ? "block" : "none";
}

// ====== Text Scan ======
async function scanText() {
    let text = document.getElementById("textInput").value;
    if (!text.trim()) return;

    const resultText = document.getElementById("result");
    const riskBar = document.getElementById("riskBar");
    const explainBox = document.getElementById("textExplanation");
    const box = document.getElementById("textBox");

    try {
        let response = await fetch("http://127.0.0.1:5000/scan/text", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: text })
        });
        let data = await response.json();

        explainBox.style.display = "block";

        if (data.verdict === "Dangerous" || data.verdict.toLowerCase() === "phishing") {
            resultText.innerHTML = "⚠ High Risk: " + data.verdict;
            riskBar.style.width = "95%";
            riskBar.style.background = "red";
            explainBox.innerHTML = `<strong>Reason:</strong> ${data.explanation || data.reason || "Suspicious content detected."}`;
            box.style.background = "rgba(255,0,0,0.3)";
            box.style.borderColor = "red";
        } else if (data.verdict.toLowerCase() === "suspicious" || data.verdict.toLowerCase() === "spam") {
            resultText.innerHTML = "⚠ Moderate Risk: " + data.verdict;
            riskBar.style.width = "70%";
            riskBar.style.background = "orange";
            explainBox.innerHTML = `<strong>Reason:</strong> ${data.explanation || data.reason || "Potential spam detected."}`;
            box.style.background = "rgba(255,165,0,0.3)";
            box.style.borderColor = "orange";
        } else {
            resultText.innerHTML = "✅ Content appears Safe";
            riskBar.style.width = "10%";
            riskBar.style.background = "#00ffcc";
            explainBox.innerHTML = `<strong>Analysis:</strong> ${data.explanation || data.reason || "No malicious patterns detected."}`;
            box.style.background = "rgba(0,255,0,0.2)";
            box.style.borderColor = "#00ffcc";
        }

    } catch (err) {
        resultText.innerHTML = "❌ Server error";
        explainBox.style.display = "block";
        explainBox.innerHTML = `<strong>Error:</strong> ${err.message}`;
        box.style.background = "rgba(255,0,0,0.2)";
        box.style.borderColor = "red";
    }
}

// ====== URL Scan ======
async function scanURL() {
    let url = document.getElementById("urlInput").value;
    if (!url.trim()) return;

    const resultText = document.getElementById("urlResult");
    const explainBox = document.getElementById("urlExplanation");
    const box = document.getElementById("urlBox");

    try {
        let response = await fetch("http://127.0.0.1:5000/scan/url", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: url })
        });
        let data = await response.json();

        explainBox.style.display = "block";

        if (data.verdict === "Dangerous" || data.verdict.toLowerCase() === "phishing") {
            resultText.innerHTML = "⚠ High Risk: " + data.verdict;
            explainBox.innerHTML = `<strong>Reason:</strong> ${data.explanation || data.reason || "Suspicious URL detected."}`;
            box.style.background = "rgba(255,0,0,0.3)";
            box.style.borderColor = "red";
        } else if (data.verdict.toLowerCase() === "suspicious" || data.verdict.toLowerCase() === "spam") {
            resultText.innerHTML = "⚠ Moderate Risk: " + data.verdict;
            explainBox.innerHTML = `<strong>Reason:</strong> ${data.explanation || data.reason || "Potential spam URL detected."}`;
            box.style.background = "rgba(255,165,0,0.3)";
            box.style.borderColor = "orange";
        } else {
            resultText.innerHTML = "✅ URL appears Safe";
            explainBox.innerHTML = `<strong>Analysis:</strong> ${data.explanation || data.reason || "No malicious patterns detected."}`;
            box.style.background = "rgba(0,255,0,0.2)";
            box.style.borderColor = "#00ffcc";
        }

    } catch (err) {
        resultText.innerHTML = "❌ Server error";
        explainBox.style.display = "block";
        explainBox.innerHTML = `<strong>Error:</strong> ${err.message}`;
        box.style.background = "rgba(255,0,0,0.2)";
        box.style.borderColor = "red";
    }
}

// ====== Chatbot Placeholder ======
function sendMessage() {
    const input = document.getElementById("chatInput");
    const chat = document.getElementById("chatBody");
    if (!input.value.trim()) return;

    let userDiv = document.createElement("div");
    userDiv.className = "user";
    userDiv.innerText = input.value;
    chat.appendChild(userDiv);

    let botDiv = document.createElement("div");
    botDiv.className = "bot";
    botDiv.innerText = "I'm Sentinel AI. I can help you identify cyber threats!";
    chat.appendChild(botDiv);

    input.value = "";
    chat.scrollTop = chat.scrollHeight;
}
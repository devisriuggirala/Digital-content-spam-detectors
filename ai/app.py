from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# ✅ HOME ROUTE (IMPORTANT)
@app.route('/')
def home():
    return "✅ Sentinel AI Backend is Running!"

# 🔎 TEXT SCAN
@app.route('/scan/text', methods=['POST'])
def scan_text():
    data = request.json
    text = data.get("text", "").lower()

    if "password" in text or "bank" in text:
        return jsonify({
            "verdict": "⚠ Dangerous",
            "threat_score": 90,
            "explanation": "Possible phishing attempt"
        })
    else:
        return jsonify({
            "verdict": "✅ Safe",
            "threat_score": 10,
            "explanation": "No issue found"
        })

# 🌐 URL SCAN
@app.route('/scan/url', methods=['POST'])
def scan_url():
    data = request.json
    url = data.get("url", "").lower()

    if "login" in url or "verify" in url:
        return jsonify({
            "verdict": "⚠ Suspicious URL",
            "explanation": "May be phishing link"
        })
    else:
        return jsonify({
            "verdict": "✅ Safe URL",
            "explanation": "Looks safe"
        })

# 🚀 RUN SERVER
if __name__ == '__main__':
    app.run(debug=True)
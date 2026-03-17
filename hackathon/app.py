from flask import Flask, request, jsonify
from flask_cors import CORS
import anthropic
import pytesseract
import json
from PIL import Image
import io
import base64
import urllib.parse

# ✅ ADD this line (don’t remove anything)
pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

app = Flask(__name__)
CORS(app)

client = anthropic.Anthropic()  # keep this also
import io, base64
import urllib.parse

app = Flask(__name__)
CORS(app)

client = anthropic.Anthropic()  # make sure API key is set

# ✅ Prompt Builder (FIXED JSON)
def build_prompt(text="", url="", email=""):
    return f"""
You are a cybersecurity expert.

Analyze for phishing, spam, or scams.

Text: {text}
URL: {url}
Email: {email}

Return ONLY JSON:

{{
  "threat_score": 0,
  "verdict": "Safe | Suspicious | Dangerous",
  "tactics": [],
  "red_flags": [],
  "safe_tips": [],
  "explanation": ""
}}
"""

# ✅ Safe JSON parser
def parse_ai_response(response):
    try:
        return json.loads(response.content[0].text)
    except:
        return {
            "threat_score": 0,
            "verdict": "Error",
            "tactics": [],
            "red_flags": ["AI response parsing failed"],
            "safe_tips": ["Try again"],
            "explanation": "Something went wrong"
        }

# ✅ TEXT
@app.route("/scan/text", methods=["POST"])
def scan_text():
    text = request.json.get("text", "")
    response = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=500,
        messages=[{"role": "user", "content": build_prompt(text=text)}]
    )
    return jsonify(parse_ai_response(response))

# ✅ URL
@app.route("/scan/url", methods=["POST"])
def scan_url():
    url = request.json.get("url", "")
    response = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=500,
        messages=[{"role": "user", "content": build_prompt(url=url)}]
    )
    return jsonify(parse_ai_response(response))

# ✅ IMAGE
@app.route("/scan/image", methods=["POST"])
def scan_image():
    image_b64 = request.json.get("image", "")
    img = Image.open(io.BytesIO(base64.b64decode(image_b64)))
    text = pytesseract.image_to_string(img)

    response = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=500,
        messages=[{"role": "user", "content": build_prompt(text=text)}]
    )
    return jsonify(parse_ai_response(response))

# ✅ EMAIL
@app.route("/scan/email", methods=["POST"])
def scan_email():
    email_content = request.json.get("email", "")
    response = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=500,
        messages=[{"role": "user", "content": build_prompt(email=email_content)}]
    )
    return jsonify(parse_ai_response(response))

# ✅ AUTO
@app.route("/scan/auto", methods=["POST"])
def scan_auto():
    data = request.json
    response = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=500,
        messages=[{"role": "user", "content": build_prompt(
            text=data.get("text",""),
            url=data.get("url",""),
            email=data.get("email","")
        )}]
    )
    return jsonify(parse_ai_response(response))
@app.route("/")
def home():
    return "Server is running successfully 🚀"
if __name__ == "__main__":
    app.run(debug=True)

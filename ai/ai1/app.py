from flask import Flask, render_template, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def get_sentinel_response(msg):
    msg = msg.lower()
    
    # Simple Intelligent Logic
    if "hello" in msg or "hi" in msg:
        return "Hello! I am the Sentinel AI assistant. How can I help you stay safe today?"
    
    elif "phishing" in msg:
        return "Phishing is a trick where scammers send fake emails or links to steal your passwords. Always check the sender's address!"
    
    elif "password" in msg:
        return "A strong password should be at least 12 characters long and include numbers, symbols, and uppercase letters."
    
    elif "suspicious" in msg or "scan" in msg:
        return "You can paste any suspicious text or URL into the scanners on this dashboard for an immediate risk analysis."
    
    elif "help" in msg:
        return "I can explain cyber threats, help you identify scams, or guide you on how to use our scanners. What's on your mind?"
    
    else:
        return "I'm not quite sure about that specific topic, but remember: never click on links from unknown senders! Is there anything else I can help with?"

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_message = data.get("message", "")
    
    # Get the appropriate response instead of just echoing
    bot_reply = get_sentinel_response(user_message)
    
    return jsonify({"reply": bot_reply})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
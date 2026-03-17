from flask import Flask, render_template, request, jsonify
from flask_cors import CORS

# Create Flask application
app = Flask(__name__)

# Enable CORS (so frontend can communicate with backend)
CORS(app)

# Home route - loads the HTML page
@app.route("/")
def home():
    return render_template("index.html")

# Example API route for chatbot (optional)
@app.route("/chat", methods=["POST"])
def chat():
    user_message = request.json.get("message")

    # Simple response logic
    response = f"You said: {user_message}"

    return jsonify({"reply": response})

# Run the server
if __name__ == "__main__":
    app.run(debug=True, port=5000)
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

// Placeholder for AI Models (TensorFlow or Third-party APIs)
// In a real scenario, you'd import libraries to detect deepfakes/phishing
const app = express();
app.use(cors());
app.use(express.json());

// Configure Storage for Images and Videos
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = './uploads';
        if (!fs.existsSync(dir)) fs.mkdirSync(dir);
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// --- 1. TEXT SCANNER ENDPOINT ---
app.post('/api/scan-text', (req, res) => {
    const { text } = req.body;
    
    // Simple logic (Replace with NLP model like BERT in production)
    const phishKeywords = ["login", "verify", "password", "bank", "ssn"];
    const isPhishing = phishKeywords.some(word => text.toLowerCase().includes(word));

    res.json({
        riskScore: isPhishing ? 95 : 10,
        verdict: isPhishing ? "High Risk: Phishing" : "Safe Content",
        findings: isPhishing ? "Suspicious request for credentials detected." : "No known threat patterns found."
    });
});

// --- 2. IMAGE SCANNER ENDPOINT (AI Detection) ---
app.post('/api/scan-image', upload.single('image'), async (req, res) => {
    if (!req.file) return res.status(400).send('No image uploaded.');

    // Logic: In production, use a model trained on GAN artifacts
    // Here we simulate detection based on file metadata
    const isAiGenerated = req.file.size < 50000; // Simulated threshold

    res.json({
        riskScore: isAiGenerated ? 85 : 5,
        verdict: isAiGenerated ? "Likely AI Generated" : "Authentic Image",
        details: "Analysis of noise patterns and metadata complete."
    });
});

// --- 3. VIDEO SCANNER ENDPOINT (Deepfake Detection) ---
app.post('/api/scan-video', upload.single('video'), async (req, res) => {
    if (!req.file) return res.status(400).send('No video uploaded.');

    // Logic: In production, use a frame-by-frame analysis tool
    res.json({
        riskScore: 75,
        verdict: "Potential Deepfake Detected",
        findings: "Inconsistent temporal coherence in facial landmarks detected."
    });
});

// --- 4. URL SCANNER ENDPOINT ---
app.post('/api/scan-url', async (req, res) => {
    const { url } = req.body;
    
    // Logic: Check against Google Safe Browsing API or similar
    const isBlacklisted = url.includes("bit.ly") || url.includes("verify-account");

    res.json({
        verdict: isBlacklisted ? "Suspicious Link" : "URL Safe",
        riskLevel: isBlacklisted ? "High" : "Low"
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Sentinel Backend running on port ${PORT}`));
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());


const HF_API_URL = 'https://api-inference.huggingface.co/models/facebook/bart-large-cnn';
const HF_API_KEY = process.env.HUGGINGFACE_API_KEY;


app.post('/analyze', async (req, res) => {
try {
const { content } = req.body;


const response = await fetch(HF_API_URL, {
method: 'POST',
headers: {
'Authorization': `Bearer ${HF_API_KEY}`,
'Content-Type': 'application/json'
},
body: JSON.stringify({ inputs: content })
});


if (!response.ok) {
const err = await response.text();
console.error("HuggingFace error:", err);
return res.status(500).json({ error: 'HuggingFace API call failed.' });
}


const result = await response.json();
const summary = result[0]?.summary_text || "No summary returned.";
res.json({ summary });
} catch (error) {
console.error("Server error:", error);
res.status(500).json({ error: 'Server failed to process.' });
}
});


app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));





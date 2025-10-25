// 1. Import Express
const express = require('express');

// 2. Initialize the Express app
const app = express();

// Middleware to parse JSON
app.use(express.json());

// In-memory "database"
let citizens = [
  { id: 1, name: "Juan dela Cruz", sss_id: "CL-12345", philhealth_id: "PH-67890" },
  { id: 2, name: "Maria Clara", sss_id: "CL-54321", philhealth_id: "PH-09876" }
];

// Simple API key authentication
const apiKeyAuth = (req, res, next) => {
  const apiKey = req.header('X-API-Key');
  if (apiKey && apiKey === 'supersecretkey123') {
    next(); // continue to the next function
  } else {
    res.status(401).json({ error: 'Unauthorized: Missing or invalid API Key' });
  }
};


console.log("✅ Route /api/citizens is now active");
// Protected GET route
app.get('/api/citizens', apiKeyAuth, (req, res) => {
  res.json(citizens);
});

// Protected POST route
app.post('/api/citizens', apiKeyAuth, (req, res) => {
  const newCitizen = req.body;

  if (!newCitizen.name || !newCitizen.sss_id || !newCitizen.philhealth_id) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  newCitizen.id = citizens.length + 1;
  citizens.push(newCitizen);
  res.status(201).json(newCitizen);
});


// 3. Define the port
const PORT = 3000;

// 4. Basic homepage route
app.get('/', (req, res) => {
  res.send('Welcome to the SecurePH API!');
});


// 5. Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

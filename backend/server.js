require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

/* // --- DATABASE CONNECTION (DISABLED FOR TESTING) ---
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));
*/

// --- 1. HARDCODED TOOLS DATA ---
// Since DB is off, we serve this array to the frontend sidebar
const MOCK_TOOLS = [
  { _id: '1', name: 'React', modelUrl: '/icons/react.glb', category: 'Frontend' },
  { _id: '2', name: 'AWS', modelUrl: '/icons/aws.glb', category: 'Cloud' },
  { _id: '3', name: 'GitHub', modelUrl: '/icons/github.glb', category: 'Tool' },
  { _id: '4', name: 'Docker', modelUrl: '/icons/docker.glb', category: 'DevOps' }
];

// --- 2. HARDCODED USER CREDENTIALS ---
const MOCK_CREDENTIALS = {
  email: "admin@test.com",
  password: "123"
};

// --- ROUTES ---

// LOGIN: Checks against the hardcoded values above
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  console.log(`Login Attempt: ${email} with pass ${password}`);

  // Simple Verification Logic
  if (email === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password) {
    console.log("✅ Login Successful");
    // Send back a fake token and the email
    return res.json({ 
      token: "fake-jwt-token-access-granted", 
      email: email 
    });
  } else {
    console.log("❌ Login Failed");
    return res.status(400).json({ message: "Invalid Email or Password" });
  }
});

// SIGNUP: Accepts ANYONE (Mock Logic)
app.post('/api/signup', (req, res) => {
  const { email, password } = req.body;
  console.log(`New User Signup: ${email}`);
  
  // Just simulate success immediately
  res.json({ 
    token: "fake-jwt-token-new-user", 
    email: email 
  });
});

// GET TOOLS: Returns the array defined at the top
app.get('/api/tools', (req, res) => {
  res.json(MOCK_TOOLS);
});

// SAVE/LOAD (Mock Responses so frontend doesn't crash)
app.post('/api/project/save', (req, res) => res.json({ message: "Saved (Mock)" }));
app.get('/api/project/:email', (req, res) => res.json({ items: [], connections: [] }));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Create .env file automatically
const fs = require('fs');
if (!fs.existsSync('.env')) {
  fs.writeFileSync('.env', 
`PORT=5000
MONGODB_URI=mongodb://localhost:27017/startup-benefits
JWT_SECRET=startup_benefits_secret_key_2024
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:3000`
  );
  console.log('.env file created with default values!');
}

// EASY VERSION - Without MongoDB (pehle test ke liye)
// Basic routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: '🚀 Startup Benefits Platform API is running!',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/deals', (req, res) => {
  res.json({
    success: true,
    count: 2,
    data: [
      {
        id: 'deal_001',
        title: "AWS Activate Credits",
        description: "Get up to $100,000 in AWS credits for your startup",
        category: "cloud",
        partner: "Amazon Web Services",
        accessLevel: "verified",
        value: "$100,000 credits",
        isActive: true
      },
      {
        id: 'deal_002',
        title: "Notion Pro Plan",
        description: "Free Notion Pro plan for 6 months",
        category: "productivity",
        partner: "Notion",
        accessLevel: "public",
        value: "6 months free",
        isActive: true
      }
    ]
  });
});

// User registration mock
app.post('/api/auth/register', (req, res) => {
  res.json({
    success: true,
    message: 'User registered successfully!',
    token: 'mock_jwt_token_for_testing',
    user: {
      id: 'user_001',
      email: req.body.email || 'test@startup.com',
      isVerified: false
    }
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 SERVER STARTED SUCCESSFULLY!`);
  console.log(`📍 Port: ${PORT}`);
  console.log(`🔗 Local: http://localhost:${PORT}`);
  console.log(`📊 Health: http://localhost:${PORT}/api/health`);
  console.log(`💾 Deals: http://localhost:${PORT}/api/deals`);
  console.log(`=========================================`);
  console.log(`\n🎯 NEXT STEP:`);
  console.log(`Open a NEW Terminal and run:`);
  console.log(`cd ../client`);
  console.log(`npm run dev`);
  console.log(`\n🌐 Then open browser: http://localhost:3000`);
  console.log(`=========================================\n`);
});
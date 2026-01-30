const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Deal = require('./models/Deal');
const Claim = require('./models/Claim');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection - SIMPLE AND WORKING
const connectDB = async () => {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect('mongodb://127.0.0.1:27017/startup-benefits');
    console.log('✅ MongoDB Connected Successfully!');
    
    // Check and seed data
    const dealsCount = await Deal.countDocuments();
    console.log(`📊 Found ${dealsCount} deals in database`);
    
    if (dealsCount === 0) {
      console.log('📝 Adding sample deals...');
      await Deal.insertMany([
        {
          title: "AWS Activate Credits",
          description: "Get up to $100,000 in AWS credits for your startup",
          longDescription: "AWS Activate provides startups with AWS credits, training, and support.",
          category: "cloud",
          partner: {
            name: "Amazon Web Services",
            logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
          },
          accessLevel: "verified",
          value: {
            discount: "$100,000",
            duration: "2 years"
          },
          isActive: true
        },
        {
          title: "Notion Pro Plan",
          description: "Free Notion Pro plan for 6 months",
          longDescription: "Get 6 months of Notion Pro for free with all premium features.",
          category: "productivity",
          partner: {
            name: "Notion",
            logo: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png"
          },
          accessLevel: "public",
          value: {
            discount: "100%",
            duration: "6 months"
          },
          isActive: true
        },
        {
          title: "Google Cloud Credits",
          description: "$2,000 in Google Cloud credits",
          longDescription: "Get $2,000 in credits for Google Cloud services.",
          category: "cloud",
          partner: {
            name: "Google Cloud",
            logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg"
          },
          accessLevel: "verified",
          value: {
            discount: "$2,000",
            duration: "1 year"
          },
          isActive: true
        },
        {
          title: "Figma Professional",
          description: "Free Figma Professional for startups",
          longDescription: "Get Figma Professional plan for your design team.",
          category: "design",
          partner: {
            name: "Figma",
            logo: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg"
          },
          accessLevel: "verified",
          value: {
            discount: "100%",
            duration: "1 year"
          },
          isActive: true
        }
      ]);
      console.log('✅ 4 sample deals added to database');
    }
  } catch (error) {
    console.log('❌ MongoDB Connection Error:', error.message);
    console.log('💡 But server will continue with API endpoints');
  }
};

// Connect to DB
connectDB();

// ========== API ENDPOINTS ==========

// Health check
app.get('/api/health', async (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  
  res.json({ 
    status: 'ok', 
    message: 'Startup Benefits Platform',
    database: dbStatus,
    timestamp: new Date().toISOString()
  });
});

// Get all deals
app.get('/api/deals', async (req, res) => {
  try {
    let deals;
    
    if (mongoose.connection.readyState === 1) {
      // Get from MongoDB
      deals = await Deal.find({ isActive: true });
    } else {
      // Fallback data
      deals = [
        {
          _id: '1',
          title: "AWS Activate Credits",
          description: "Get up to $100,000 in AWS credits",
          category: "cloud",
          accessLevel: "verified"
        },
        {
          _id: '2',
          title: "Notion Pro Plan",
          description: "Free Notion Pro for 6 months",
          category: "productivity",
          accessLevel: "public"
        }
      ];
    }
    
    res.json({
      success: true,
      count: deals.length,
      data: deals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching deals'
    });
  }
});

// Get single deal
app.get('/api/deals/:id', async (req, res) => {
  try {
    let deal;
    
    if (mongoose.connection.readyState === 1) {
      deal = await Deal.findById(req.params.id);
    }
    
    if (!deal) {
      // Sample fallback
      const sampleDeals = {
        '1': {
          _id: '1',
          title: "AWS Activate Credits",
          description: "Get up to $100,000 in AWS credits",
          longDescription: "Detailed description here...",
          category: "cloud",
          accessLevel: "verified",
          value: { discount: "$100,000" }
        },
        '2': {
          _id: '2',
          title: "Notion Pro Plan",
          description: "Free Notion Pro for 6 months",
          longDescription: "Detailed description here...",
          category: "productivity",
          accessLevel: "public",
          value: { discount: "100%" }
        }
      };
      
      deal = sampleDeals[req.params.id];
    }
    
    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }
    
    res.json({
      success: true,
      data: deal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching deal'
    });
  }
});

// User registration
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    res.json({
      success: true,
      message: 'Registration successful (demo)',
      user: {
        id: 'user_' + Date.now(),
        email,
        name,
        isVerified: false
      },
      token: 'demo_jwt_token'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Registration failed'
    });
  }
});

// User login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    res.json({
      success: true,
      message: 'Login successful (demo)',
      user: {
        id: 'user_123',
        email,
        name: 'Demo User',
        isVerified: true
      },
      token: 'demo_jwt_token_' + Date.now()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Login failed'
    });
  }
});

// Claim a deal
app.post('/api/claims', async (req, res) => {
  try {
    const { userId, dealId } = req.body;
    
    res.json({
      success: true,
      message: 'Deal claimed successfully (demo)',
      claim: {
        id: 'claim_' + Date.now(),
        userId,
        dealId,
        status: 'pending',
        claimedAt: new Date()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to claim deal'
    });
  }
});

// Get user's claims
app.get('/api/users/:userId/claims', async (req, res) => {
  try {
    res.json({
      success: true,
      data: [
        {
          id: 'claim_1',
          dealId: '1',
          status: 'approved',
          claimedAt: new Date()
        }
      ]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch claims'
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 SERVER STARTED on http://localhost:${PORT}`);
  console.log(`=========================================`);
  console.log(`📊 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`💼 Deals API: http://localhost:${PORT}/api/deals`);
  console.log(`🔐 Auth: POST http://localhost:${PORT}/api/auth/login`);
  console.log(`=========================================`);
});
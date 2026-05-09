import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Import your Database Models
import CameraStatus from './models/CameraStatus.js';
import CameraFaultLog from './models/CameraFaultLog.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// --- Connect to MongoDB ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB successfully!'))
  .catch((err) => console.error('❌ MongoDB connection error:', err.message));


// ==========================================
// 📸 CAMERA STATUS API ROUTES
// ==========================================

// 1. GET cameras for a specific crane
app.get('/api/cameras', async (req, res) => {
  try {
    const { crane_number } = req.query;
    // If a crane_number is provided, filter by it. Otherwise, return all.
    const filter = crane_number ? { crane_number: Number(crane_number) } : {};
    
    const cameras = await CameraStatus.find(filter).sort({ camera_number: 1 });
    res.json(cameras);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. CREATE a new camera status
app.post('/api/cameras', async (req, res) => {
  try {
    const newCamera = new CameraStatus(req.body);
    const savedCamera = await newCamera.save();
    res.status(201).json(savedCamera);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 3. UPDATE an existing camera status
app.put('/api/cameras/:id', async (req, res) => {
  try {
    const updatedCamera = await CameraStatus.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true } // Returns the updated document
    );
    res.json(updatedCamera);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


// ==========================================
// 🚨 CAMERA FAULT LOG API ROUTES
// ==========================================

// 1. GET fault logs (can filter by crane and camera)
app.get('/api/faultlogs', async (req, res) => {
  try {
    const { crane_number, camera_number } = req.query;
    let filter = {};
    if (crane_number) filter.crane_number = Number(crane_number);
    if (camera_number) filter.camera_number = Number(camera_number);

    // Sort by newest reported date first
    const logs = await CameraFaultLog.find(filter).sort({ reported_date: -1 }).limit(10);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. CREATE a new fault log
app.post('/api/faultlogs', async (req, res) => {
  try {
    const newLog = new CameraFaultLog(req.body);
    const savedLog = await newLog.save();
    res.status(201).json(savedLog);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 3. UPDATE a fault log (usually to add the resolved_date)
app.put('/api/faultlogs/:id', async (req, res) => {
  try {
    const updatedLog = await CameraFaultLog.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    res.json(updatedLog);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
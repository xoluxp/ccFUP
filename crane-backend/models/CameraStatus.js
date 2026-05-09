import mongoose from 'mongoose';

const cameraStatusSchema = new mongoose.Schema({
  crane_number: { type: Number, required: true },
  camera_number: { type: Number, required: true },
  camera_type: { type: String, enum: ['main', 'secondary'], required: true },
  status: { type: String, default: 'green' },
  description: { type: String, default: '' },
  fault_reported_date: { type: Date, default: null },
  fault_resolved_date: { type: Date, default: null },
}, { 
  timestamps: true // Automatically adds createdAt and updatedAt dates
});

export default mongoose.model('CameraStatus', cameraStatusSchema);
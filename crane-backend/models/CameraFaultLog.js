import mongoose from 'mongoose';

const cameraFaultLogSchema = new mongoose.Schema({
  crane_number: { type: Number, required: true },
  camera_number: { type: Number, required: true },
  camera_type: { type: String, required: true },
  status: { type: String, required: true },
  description: { type: String },
  reported_date: { type: Date, required: true },
  month: { type: String, required: true }, // e.g., '2024-05'
  resolved_date: { type: Date, default: null },
  ttr_hours: { type: Number, default: null },
}, {
  timestamps: true
});

export default mongoose.model('CameraFaultLog', cameraFaultLogSchema);
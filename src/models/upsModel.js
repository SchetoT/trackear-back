import mongoose from 'mongoose';

const upsSchema = new mongoose.Schema({
  trackingNumber: { type: String, required: true, unique: true },
  courier: String,
  status: String,
  lastUpdate: String,
  history: [
    {
      description: String,
      date: String,
      location: String,
    }
  ]
}, { timestamps: true });

const UPS = mongoose.model('UPS', upsSchema);
export default UPS;

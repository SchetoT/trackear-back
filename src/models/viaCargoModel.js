import mongoose from 'mongoose';

const viaCargoSchema = new mongoose.Schema({
  trackingNumber: { type: String, required: true, unique: true },
  lastStatus: String,
  lastDate: String,
  history: [
    {
      date: String,
      location: String,
      action: String,
    }
  ],
}, { timestamps: true });

const ViaCargo = mongoose.model('ViaCargo', viaCargoSchema);
export default ViaCargo;

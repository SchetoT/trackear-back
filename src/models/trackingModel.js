import mongoose from "mongoose";

const trackingSchema = new mongoose.Schema({
    trackingNumber: { type: String, required: true, unique: true },
    carrier: { type: String, required: true },
    history: [
        {
            date: Date,
            status: String,
            location: String,
            description: String
        }
    ],
    lastUpdated: { type: Date, default: Date.now }
});

const Tracking = mongoose.model("Tracking", trackingSchema);

export default Tracking;  // Solo esta línea

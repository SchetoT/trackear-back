// buscpackModel.js
import mongoose from 'mongoose';

const trackingSchema = new mongoose.Schema({
  trackingNumber: { type: String, required: true },
  estado: { type: String },
  fechaHora: { type: String },
  nroComprobante: { type: String },
  cantidadPiezas: { type: Number },
  piezas: [String],
  pesoTotal: { type: Number },
  receptor: { type: String },
  documentoReceptor: { type: String },
  agenciaDestino: { type: String },
  seguimiento: [
    {
      fecha: { type: String },
      estado: { type: String }
    }
  ]
});

const TrackingBuspack = mongoose.model('TrackingBuspack', trackingSchema);
export default TrackingBuspack;

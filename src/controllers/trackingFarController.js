import axios from 'axios';
import { parseFarTracking } from '../models/farModel.js';

const getFarTrackingDetails = async (req, res) => {
  const { trackingNumber } = req.params;
  const url = `https://m.far800.com/?action=tracking&num=${trackingNumber}&lang=en`;

  try {
    const response = await axios.get(url, {
      headers: {
        'accept': 'application/json, text/javascript, */*; q=0.01',
        'user-agent': 'Mozilla/5.0'
      }
    });

    const trackingData = parseFarTracking(response.data, trackingNumber);
    res.json(trackingData);
  } catch (error) {
    console.error('Error al rastrear en FAR:', error.message);
    res.status(500).json({ error: 'Error al rastrear el paquete en FAR.' });
  }
};

export default { getFarTrackingDetails };

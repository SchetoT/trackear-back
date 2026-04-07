import UPS from '../models/upsModel.js';
import scrapeUPS from '../scrapper/upsScraper.js';


async function getTrackingUPSDetails(req, res) {
  const { trackingNumber } = req.params;

  if (!trackingNumber) {
    return res.status(400).json({ error: 'Falta el número de seguimiento' });
  }

  try {
    const data = await scrapeUPS(trackingNumber);

    if (!data) {
      return res.status(404).json({ error: 'No se encontró información para este envío' });
    }

    const updated = await UPS.findOneAndUpdate(
      { trackingNumber },
      { ...data },
      { upsert: true, new: true }
    );

    res.json(updated);
  } catch (error) {
    console.error('Error en trackingUpsController:', error.message);
    res.status(500).json({ error: 'Error al obtener información del envío UPS' });
  }
}

export default {
  getTrackingUPSDetails,
};

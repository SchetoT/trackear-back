// trackingViaCargoController.js
import ViaCargo from '../models/viaCargoModel.js';
import scrapeViaCargo from '../scrapper/viaCargoScraper.js';

async function getTrackingViaCargoDetails(req, res) {
  const { trackingNumber } = req.params;
  if (!trackingNumber) return res.status(400).json({ error: 'Falta número de seguimiento' });

  try {
    const data = await scrapeViaCargo(trackingNumber);
    if (!data) return res.status(404).json({ error: 'No se encontraron datos para este número de seguimiento' });

    const updated = await ViaCargo.findOneAndUpdate(
      { trackingNumber },
      { ...data, trackingNumber },
      { upsert: true, new: true }
    );

    res.json(updated);
  } catch (error) {
    console.error('Error en trackViaCargo controller:', error.message);
    res.status(500).json({ error: 'Error al obtener información de Vía Cargo' });
  }
}

export default { getTrackingViaCargoDetails };

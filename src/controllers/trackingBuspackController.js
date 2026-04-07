import { scrapeBuspackTracking } from '../scrapper/buspackScraper.js';

export const getTrackingBuspackDetails = async (req, res) => {
  const { trackingNumber } = req.params;

  try {
    const trackingDetails = await scrapeBuspackTracking(trackingNumber);

    if (!trackingDetails) {
      return res.status(404).json({
        error: 'No se encontró información para ese número de seguimiento'
      });
    }

    return res.json(trackingDetails);
  } catch (error) {
    console.error('getTrackingBuspackDetails error:', error.message);

    return res.status(502).json({
      error: 'No se pudo obtener el seguimiento de Buspack'
    });
  }
};
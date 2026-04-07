import obtenerDetallesAndreani from '../scrapper/andreaniScraper.js';

class TrackingControllerAndreani {
  async getTrackingDetails(req, res) {
    const { numeroEnvio } = req.params;

    try {
      const detalles = await obtenerDetallesAndreani(numeroEnvio);
      return res.json(detalles);
    } catch (error) {
      console.error('Error al obtener los detalles del envío Andreani:', error.message);

      return res.status(502).json({
        error: 'No se pudo obtener el seguimiento de Andreani'
      });
    }
  }
}

export default new TrackingControllerAndreani();
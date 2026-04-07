import { ocaScraper } from '../scrapper/ocaScraper.js';

export const getTrackingOca = async (req, res) => {
  const { numeroEnvio } = req.params;
  const { cuit, nroDocumentoCliente } = req.query;

  if (!cuit || !nroDocumentoCliente) {
    return res.status(400).json({
      error: 'CUIT y NroDocumentoCliente son obligatorios'
    });
  }

  try {
    const data = await ocaScraper(numeroEnvio, nroDocumentoCliente, cuit);

    if (!data || !data.historial || data.historial.length === 0) {
      return res.status(404).json({
        error: 'No se encontraron movimientos para ese envío'
      });
    }

    return res.json(data);
  } catch (err) {
    console.error('getTrackingOca error:', err?.message || err);

    return res.status(502).json({
      error: 'No se pudieron obtener los datos de OCA'
    });
  }
};
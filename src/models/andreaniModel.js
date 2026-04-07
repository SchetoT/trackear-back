import AndreaniModel from '../models/andreaniModel.js'; // ✅ nombre de tu archivo con la clase

async function getTrackingDetails(req, res) {
  const { numeroEnvio } = req.params;
  console.log('➡️ Entró a getTrackingDetails con params:', req.params);
  try {
    const andreani = new AndreaniModel(numeroEnvio);
    const data = await andreani.obtenerDetallesEnvio();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tracking de Andreani' });
  }
}

export default { getTrackingDetails };

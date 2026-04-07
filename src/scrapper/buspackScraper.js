import axios from 'axios';
import config from '../config/config.js';

export async function scrapeBuspackTracking(trackingNumber) {
  try {
    const url = 'https://rest.empresar-sys.com.ar:1433/convenios/estadoDelivery/template';

    const response = await axios.get(url, {
      params: {
        numero: trackingNumber,
        token: config.BUSPACK_TOKEN
      },
      timeout: 12000,
      headers: {
        Accept: 'application/json, text/plain, */*',
        'User-Agent': 'Mozilla/5.0'
      }
    });

    return response.data;
  } catch (error) {
    console.error('Error al obtener datos de Buspack:', error.response?.data || error.message);
    throw new Error('BUSPACK_TRACKING_FAILED');
  }
}
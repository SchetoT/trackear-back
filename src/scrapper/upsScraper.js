import axios from 'axios';

export default async function scrapeUPS(trackingNumber) {
  const url = `https://api.ordertracker.com/public/trackinglinks?trackingstring=${trackingNumber}`;

  try {
    const { data } = await axios.get(url, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        'Origin': 'https://www.ordertracker.com',
      }
    });

    if (!data || !data.number) {
      return null;
    }

    const history = data?.checkpoints?.map(c => ({
      description: c.message || 'Sin descripción',
      date: c.checkpoint_time || '',
      location: c.location || ''
    })) || [];

    return {
      trackingNumber: data.number,
      courier: data.slug || 'ups',
      status: data.status || 'Desconocido',
      lastUpdate: data.last_updated_at || '',
      history,
    };

  } catch (error) {
    console.error('Error al consultar el tracking de UPS:', error.message);
    return null;
  }
}

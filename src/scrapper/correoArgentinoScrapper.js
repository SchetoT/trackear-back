import axios from 'axios';
import * as cheerio from 'cheerio';

export async function scrapeEcommerceTracking(trackingNumber) {
  const url = `https://www.example-ecommerce.com/tracking/${trackingNumber}`; // Asegúrate de poner la URL correcta

  try {
    const response = await axios.get(url);
    const html = response.data;

    const $ = cheerio.load(html);
    const movimientos = [];

    // Ajusta el selector según la página web que estás scraping
    $('table.tracking-table tbody tr').each((index, element) => {
      const tds = $(element).find('td');
      movimientos.push({
        fecha: $(tds[0]).text().trim(),
        estado: $(tds[1]).text().trim(),
        descripcion: $(tds[2]).text().trim()
      });
    });

    return movimientos;

  } catch (error) {
    console.error('Error al obtener los datos de ecommerce:', error);
    return 'error';
  }
}

import axios from 'axios';
import * as cheerio from 'cheerio';

export async function trackPackageNacional(req, res) {
  const rawTracking = req.params.trackingNumber.toUpperCase();
  console.log(`Recibido tracking nacional: ${rawTracking}`);

  const regex = /^([A-Z]{2})(\d{8,12})([A-Z]{2})?$/;
  const match = rawTracking.match(regex);

  if (!match) {
    return res.status(400).json({
      error: 'El número de seguimiento debe tener el formato: 2 letras + 8-12 dígitos (+ opcionalmente 2 letras al final)'
    });
  }

  const producto = match[1];
  const numero = match[2];
  const pais = 'AR';

  console.log(`Usando producto: ${producto}, numero: ${numero}, pais: ${pais}`);

  try {
    const response = await axios.post(
      'https://www.correoargentino.com.ar/sites/all/modules/custom/ca_forms/api/wsFacade.php',
      new URLSearchParams({
        action: 'ondnc',
        id: numero,
        producto: producto,
        pais: pais
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
          'Referer': 'https://www.correoargentino.com.ar/',
          'X-Requested-With': 'XMLHttpRequest'
        }
      }
    );

    const html = response.data;
    const $ = cheerio.load(html);
    const movimientos = [];

    $('#no-more-tables table tbody tr').each((index, element) => {
      const tds = $(element).find('td');
      if (tds.length > 0) {
        movimientos.push({
          fecha: $(tds[0]).text().trim(),
          planta: $(tds[1]).text().trim(),
          historia: $(tds[2]).text().trim(),
          estado: $(tds[3]).text().trim()
        });
      }
    });

    if (movimientos.length > 0) {
      res.json({
        trackingNumber: rawTracking,
        producto,
        pais,
        cantidadMovimientos: movimientos.length,
        movimientos
      });
    } else {
      res.status(404).json({ error: 'No se encontraron movimientos para este número de seguimiento.' });
    }
  } catch (error) {
    console.error('Error al consultar el tracking nacional:', error.message);
    res.status(500).json({ error: 'Error al consultar el tracking nacional' });
  }
}

export async function trackPackageEcommerce(req, res) {
    const trackingNumber = req.params.trackingNumber;
    console.log(`Recibido tracking ecommerce: ${trackingNumber}`);

    try {
      const response = await axios.post(
        'https://www.correoargentino.com.ar/sites/all/modules/custom/ca_forms/api/wsFacade.php',
        new URLSearchParams({
          action: 'ecommerce',
          id: trackingNumber
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
            'Referer': 'https://www.correoargentino.com.ar/',
            'X-Requested-With': 'XMLHttpRequest'
          }
        }
      );

      const html = response.data;
      const $ = cheerio.load(html);
      const movimientos = [];

      // Ajustar el selector según el HTML que recibas
      $('table tbody tr').each((index, element) => {
        const tds = $(element).find('td');
        if (tds.length > 0) {
          movimientos.push({
            fecha: $(tds[0]).text().trim(),
            estado: $(tds[1]).text().trim(),
            detalles: $(tds[2]).text().trim()
          });
        }
      });

      if (movimientos.length > 0) {
        res.json({
          trackingNumber,
          cantidadMovimientos: movimientos.length, // Contador de movimientos
          movimientos
        });
      } else {
        res.status(404).json({ error: 'No se encontraron movimientos para este número de seguimiento.' });
      }
    } catch (error) {
      console.error('Error al consultar el tracking ecommerce:', error.message);
      res.status(500).json({ error: 'Error al consultar el tracking ecommerce' });
    }
}

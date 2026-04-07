// viaCargoScraper.js
import puppeteer from 'puppeteer';
import axios from 'axios';

const scrapeViaCargo = async (trackingNumber) => {
  let browser;
  try {
    // 1️⃣ Abrir Puppeteer para obtener tokenRecaptcha dinámico
    browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    // Ir a la página oficial de seguimiento
    await page.goto('https://formularios.viacargo.com.ar/seguimiento-envio', { waitUntil: 'networkidle2' });

    // Esperar que el input del token esté presente
    await page.waitForSelector('input[name="tokenRecaptcha"]', { timeout: 10000 });

    // Extraer el valor del token
    const tokenRecaptcha = await page.$eval('input[name="tokenRecaptcha"]', el => el.value);

    if (!tokenRecaptcha) throw new Error('No se pudo obtener tokenRecaptcha');

    await browser.close();

    // 2️⃣ Hacer la request al endpoint JSON de Vía Cargo
    const url = `https://ws.busplus.com.ar/alerce/tracking?NumeroEnvio=${trackingNumber}&tokenRecaptcha=${tokenRecaptcha}`;

    const { data } = await axios.get(url, {
      headers: {
        'Referer': 'https://formularios.viacargo.com.ar/seguimiento-envio',
        'Origin': 'https://formularios.viacargo.com.ar',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
        'public-key': 'ikh&/54g.Op',
        'Accept': 'application/json'
      }
    });

    if (!data.ok || !data.ok.length) return null;

    const obj = data.ok[0].objeto;

    // 3️⃣ Parsear la info en formato limpio
    const history = obj.listaEventos?.map(ev => ({
      date: ev.fechaEvento,
      location: ev.deleNombre,
      action: ev.descripcion
    })) || [];

    return {
      trackingNumber: obj.numeroEnvio,
      lastStatus: history[0]?.action || null,
      lastDate: history[0]?.date || null,
      history
    };

  } catch (error) {
    console.error('Error scrapeando Via Cargo:', error.message);
    if (browser) await browser.close();
    return null;
  }
};

export default scrapeViaCargo;

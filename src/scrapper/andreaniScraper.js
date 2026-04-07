import axios from 'axios';

function stripHtmlTags(str) {
  return String(str || '').replace(/<[^>]*>/g, '').trim();
}

async function obtenerDetallesAndreani(numeroEnvio) {
  try {
    const url = `https://tracking-api.andreani.com/api/v1/Tracking?idReceptor=1&idSistema=1&userData=%7B%22mail%22%3A%22%22%7D&numeroAndreani=${numeroEnvio}`;

    const response = await axios.get(url, {
      headers: {
        Authorization: 'XqPMiwXzTRKHH0mF3gmtPtQt3LNGIuqCTdgaUHINMdmlaFid0x9MzlYTKXPxluYQ'
      },
      timeout: 15000
    });

    const data = response.data;

    const procesoActual = data?.procesoActual?.titulo || '';
    const fechaEstimadaDeEntrega = data?.fechaEstimadaDeEntrega || '';
    const timelines = Array.isArray(data?.timelines) ? data.timelines : [];

    if (!timelines.length && !procesoActual) {
      throw new Error('Andreani no devolvió datos del envío');
    }

    return {
      estado: stripHtmlTags(procesoActual) || 'Sin estado informado',
      fechaEntrega: stripHtmlTags(fechaEstimadaDeEntrega),
      movimientos: timelines.map((evento) => ({
        fecha: evento?.fechaUltimoEvento || '',
        estado: stripHtmlTags(evento?.estado || evento?.titulo || ''),
        evento: stripHtmlTags(evento?.traducciones?.[0]?.traduccion || evento?.descripcion || '')
      }))
    };
  } catch (error) {
    const status = error?.response?.status;
    const responseData = error?.response?.data;

    console.error('Error al obtener los detalles de Andreani:', {
      status,
      responseData,
      message: error.message
    });

    if (status === 401 || status === 403) {
      throw new Error('Andreani rechazó la autenticación de la consulta');
    }

    if (status === 404) {
      throw new Error('No se encontró el envío en Andreani');
    }

    throw new Error('No se pudo obtener el seguimiento del envío');
  }
}

export default obtenerDetallesAndreani;
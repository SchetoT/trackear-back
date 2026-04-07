import axios from "axios";
import { parseStringPromise } from "xml2js";

export const ocaScraper = async (numeroEnvio, nroDocumentoCliente, cuit) => {
  try {
    const url = "https://oca-advance-tracking.vercel.app/api/tracking/trackPackage";

    const { data } = await axios.get(url, {
      params: {
        Pieza: numeroEnvio,
        CUIT: cuit,
        NroDocumentoCliente: nroDocumentoCliente,
      },
    });

    // El XML viene dentro de data.result
    const xml = data.result;

    // Convertir XML a JSON
    const parsed = await parseStringPromise(xml, { explicitArray: false });

    // Accedemos al dataset con los movimientos
    const tablas = parsed?.DataSet?.["diffgr:diffgram"]?.NewDataSet?.Table;
    if (!tablas) throw new Error("Sin datos en respuesta de OCA");

    // Nos aseguramos de que siempre sea un array
    const rows = Array.isArray(tablas) ? tablas : [tablas];

    // Mapeamos cada movimiento separando estado y sucursal
    const movimientos = rows.map((t) => {
      const desc = t.Desdcripcion_Estado || "";

      let estado = desc;
      let sucursal = "";

      // Separar cuando haya "Suc:"
      if (desc.includes("Suc:")) {
        const partes = desc.split("Suc:");
        estado = partes[0].trim().replace(/[-–]\s*$/, ""); // limpia guiones o espacios sobrantes
        sucursal = partes[1]?.trim() || "";
      }

      return {
        fecha: t.fecha,
        estado,
        sucursal,
        motivo: t.Descripcion_Motivo,
      };
    });

    // Tomar el último estado como el actual
    const estadoActual = movimientos[movimientos.length - 1]?.estado || "Desconocido";

    return {
      numeroEnvio,
      estado: estadoActual,
      historial: movimientos,
    };
  } catch (error) {
    console.error("Error en ocaScraper:", error.message);
    throw new Error("No se pudo obtener información de OCA");
  }
};

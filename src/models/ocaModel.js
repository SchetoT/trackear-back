
export const parseOcaResponse = (rawData) => {
  if (!rawData || !rawData.TrackPiezaResult) return null;

  const result = rawData.TrackPiezaResult;

  return {
    estado: result.Estado || "Desconocido",
    descripcion: result.Descripcion || "",
    movimientos: result.Eventos?.map((evento) => ({
      fecha: evento.Fecha,
      estado: evento.Estado,
      lugar: evento.Sucursal,
    })) || [],
  };
};

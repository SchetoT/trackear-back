export const parseFarTracking = (data, trackingNumber) => {
    if (!data || !data.data || !Array.isArray(data.data)) {
      return {
        trackingNumber,
        status: 'No tracking info found',
        history: []
      };
    }
  
    const history = data.data.map(entry => ({
      date: entry.time,
      location: 'N/A',
      description: entry.context,
      timezone: entry.timeZone
    }));
  
    return {
      trackingNumber,
      destination: data.dest || 'N/A',
      status: history[0]?.description || 'No info available',
      history
    };
  };
  
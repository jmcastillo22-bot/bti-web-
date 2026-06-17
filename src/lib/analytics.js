// Tracking de interés, privacy-first. Dispara eventos a Umami si está cargado;
// si no, no hace nada (los hooks quedan listos para cuando se instale Umami).
export function track(event, data) {
  try {
    if (typeof window !== 'undefined' && window.umami && typeof window.umami.track === 'function') {
      window.umami.track(event, data)
    }
  } catch { /* noop */ }
}

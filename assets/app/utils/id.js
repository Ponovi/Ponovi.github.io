// Jedinstven ID (UUID). Date.now() može da se sudari i neupotrebljiv je za sync/deljenje ruta.
export function newId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}

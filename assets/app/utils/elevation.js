// GPS visina je šumna (±5–15 m). Sirovi "diff >= 3 m" iz App.jsx pumpa uspon i daje
// besmislene nagibe. Ovde: eksponencijalno glađenje + histereza + prozor za nagib.
export function createElevationTracker({ alpha = 0.3, threshold = 4, maxJump = 60, maxAltAccuracy = 30, gain = 0, loss = 0 } = {}) {
  let smooth = null;
  let ref = null;
  const state = () => ({
    altitude: smooth === null ? null : Math.round(smooth),
    gain: Math.round(gain),
    loss: Math.round(loss),
  });
  return {
    push(alt, altAccuracy) {
      if (!Number.isFinite(alt)) return state();
      if (Number.isFinite(altAccuracy) && altAccuracy > maxAltAccuracy) return state();
      if (smooth === null) {
        smooth = alt; ref = alt;
        return state();
      }
      if (Math.abs(alt - smooth) > maxJump) return state(); // skok = greška prijemnika
      smooth += alpha * (alt - smooth);
      const diff = smooth - ref;
      if (diff >= threshold) { gain += diff; ref = smooth; }
      else if (diff <= -threshold) { loss += -diff; ref = smooth; }
      return state();
    },
    get: state,
  };
}

// Nagib (%) računat preko prozora od >= windowM metara, ne između dve susedne tačke.
export function createSlopeEstimator(windowM = 30) {
  const buf = [];
  return {
    push(distM, alt) {
      if (!Number.isFinite(alt)) return null;
      buf.push({ d: distM, alt });
      while (buf.length > 2 && distM - buf[1].d > windowM * 3) buf.shift();
      for (let i = buf.length - 2; i >= 0; i--) {
        const run = distM - buf[i].d;
        if (run >= windowM) {
          const s = ((alt - buf[i].alt) / run) * 100;
          return Math.abs(s) <= 60 ? Math.round(s) : null;
        }
      }
      return null;
    },
  };
}

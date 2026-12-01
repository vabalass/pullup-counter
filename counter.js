// Pull-up rep counter: pure state machine over MediaPipe pose landmarks (normalized, y grows down).
export const DEFAULTS = { extendDeg: 150, topMargin: 0.01, offBarMs: 1500, minVis: 0.5 };

function angle(a, b, c) {
  const ab = Math.atan2(a.y - b.y, a.x - b.x), cb = Math.atan2(c.y - b.y, c.x - b.x);
  let d = Math.abs(ab - cb) * 180 / Math.PI;
  return d > 180 ? 360 - d : d;
}

// Reduce 33 landmarks to the few numbers the counter needs.
export function features(lm, minVis = DEFAULTS.minVis) {
  const ids = [0, 9, 10, 11, 12, 13, 14, 15, 16];
  const ok = ids.every(i => (lm[i].visibility ?? 1) >= minVis);
  const elbow = (angle(lm[11], lm[13], lm[15]) + angle(lm[12], lm[14], lm[16])) / 2;
  const wristY = (lm[15].y + lm[16].y) / 2;
  const shoulderY = (lm[11].y + lm[12].y) / 2;
  const mouthY = (lm[9].y + lm[10].y) / 2;
  const chinY = mouthY + (mouthY - lm[0].y); // chin ≈ one nose-to-mouth gap below mouth
  return { ok, elbow, wristY, chinY, onBar: wristY < shoulderY };
}

// step(features|null, ms) -> list of events: start | rep | end.
export function createCounter(opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  let inSet = false, phase = 'idle', reps = 0, lastOnBar = 0;
  return {
    get reps() { return reps; },
    get phase() { return phase; },
    adjust(n) { if (inSet) reps = Math.max(0, reps + n); return reps; },
    step(f, t) {
      const ev = [];
      if (f && f.ok && f.onBar) {
        lastOnBar = t;
        if (!inSet) { inSet = true; reps = 0; phase = 'pending'; ev.push({ type: 'start' }); }
        if (phase !== 'down' && f.elbow >= o.extendDeg) phase = 'down';
        else if (phase === 'down' && f.chinY < f.wristY - o.topMargin) {
          reps++; phase = 'up'; ev.push({ type: 'rep', reps });
        }
      }
      if (inSet && t - lastOnBar > o.offBarMs) {
        ev.push({ type: 'end', reps }); inSet = false; phase = 'idle';
      }
      return ev;
    },
  };
}

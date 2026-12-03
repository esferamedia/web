// Geometría Esfera. Todo sale de tres círculos: C(0,0,√2), C(d,0,1), C(0,0,½).
export const S2 = Math.SQRT2;
export const C = (cx: number, cy: number, r: number) =>
  `M${(cx - r).toFixed(4)},${cy.toFixed(4)}a${r.toFixed(4)},${r.toFixed(4)} 0 1,0 ${(2 * r).toFixed(4)},0a${r.toFixed(4)},${r.toFixed(4)} 0 1,0 ${(-2 * r).toFixed(4)},0Z`;
export const logo = (d = 1) => C(0, 0, S2) + C(d, 0, 1) + C(0, 0, 0.5);
export const LENS = 'M1,-1A1,1 0 0,0 1,1A1.41421,1.41421 0 0,0 1,-1Z';
// Método: el lente entra en la esfera fase por fase. La quinta fase es el logo.
export const FASES = [3.0, 2.35, 1.8, 1.35, 1.0];
// easeOutBack, como un enfoque real que se pasa un poquito
export const back = (t: number) => { const s = 1.4; return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2); };

// Semitono de esfera: luz desde arriba a la izquierda
export function esferaSemitono(paso = 0.085) {
  const pts: string[] = [];
  for (let y = -1; y <= 1; y += paso) for (let x = -1; x <= 1; x += paso) {
    const n = x * x + y * y; if (n > 1) continue;
    const z = Math.sqrt(1 - n);
    const luz = Math.max(0, (-x * 0.5 - y * 0.6 + z * 0.62));
    const r = paso * 0.5 * Math.sqrt(1 - Math.min(1, luz)) * 1.05;
    if (r > 0.004) pts.push(`<circle cx="${x.toFixed(3)}" cy="${y.toFixed(3)}" r="${r.toFixed(4)}"/>`);
  }
  return pts.join('');
}

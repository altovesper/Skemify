/** Engraved rosette behind the sample certificate: eight copies of r = 104 + 34 sin(12a + p), in a 300 unit box. */
const wave = (phase: number): string => {
  const points = Array.from({ length: 361 }, (_, i) => {
    const a = (i * Math.PI) / 180;
    const r = 104 + 34 * Math.sin(12 * a + phase);
    return `${(150 + r * Math.cos(a)).toFixed(1)} ${(150 + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
};

export const ROSETTE = Array.from({ length: 8 }, (_, k) => wave((k * Math.PI) / 4)).join('');

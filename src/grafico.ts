import { CATALOGO } from "./nucleo.ts";

// Gráfico determinístico (byte a byte): faixa de luz ideal de cada planta.
export function graficoSVG(): string {
  const chaves = Object.keys(CATALOGO).sort();
  const x0 = 190;
  const escala = 48; // px por hora (0–10 h)
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 460" role="img" aria-label="Luz ideal por planta">\n`;
  s += `<rect width="820" height="460" fill="#0b0f1a"/>\n`;
  s += `<text x="40" y="52" font-family="sans-serif" font-size="26" font-weight="700" fill="#f8fafc">ARA 181 · luz ideal por planta (h/dia)</text>\n`;
  chaves.forEach((chave, i) => {
    const p = CATALOGO[chave];
    const y = 96 + i * 66;
    s += `<text x="40" y="${y + 24}" font-family="sans-serif" font-size="19" fill="#cbd5e1">${chave}</text>\n`;
    s += `<rect x="${x0}" y="${y}" width="${10 * escala}" height="34" rx="17" fill="#1e263a"/>\n`;
    s += `<rect x="${x0 + p.luzMin * escala}" y="${y}" width="${(p.luzMax - p.luzMin) * escala}" height="34" rx="17" fill="#a3e635"/>\n`;
    s += `<text x="${x0 + 10 * escala + 18}" y="${y + 25}" font-family="sans-serif" font-size="21" font-weight="700" fill="#bef264">${p.luzMin}–${p.luzMax} h</text>\n`;
  });
  s += `<text x="40" y="438" font-family="sans-serif" font-size="15" fill="#64748b">guia local e determinístico · 127.0.0.1:1810</text>\n</svg>\n`;
  return s;
}

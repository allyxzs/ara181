import { readFileSync } from "node:fs";
import { avaliar, demo, formatar } from "./nucleo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";

const cmd = process.argv[2];
try {
  if (cmd === "--version" || cmd === "version") {
    console.log("ara181 1.0.0");
  } else if (cmd === "demo") {
    process.stdout.write(formatar(demo()));
  } else if (cmd === "avaliar") {
    const arquivo = process.argv[3];
    if (!arquivo) throw new Error("uso: ara181 avaliar <arquivo.json>");
    process.stdout.write(formatar(avaliar(JSON.parse(readFileSync(arquivo, "utf-8")))));
  } else if (cmd === "grafico") {
    process.stdout.write(graficoSVG());
  } else if (cmd === "serve") {
    servir();
  } else {
    console.log("ARA 181 · Jardinagem do Zero — solo, luz, rega e primeiras plantas");
    console.log("uso: ara181 <demo|avaliar <arquivo.json>|grafico|serve|--version>");
    process.exit(2);
  }
} catch (e) {
  console.error("erro:", e instanceof Error ? e.message : String(e));
  process.exit(1);
}

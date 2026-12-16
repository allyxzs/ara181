import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { avaliar, demo } from "./nucleo.ts";
import { paginaHTML } from "./pagina.ts";

export const PORTA = 1810;

function json(res: ServerResponse, status: number, corpo: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(corpo));
}

export function criarServidor(): Server {
  return createServer((req: IncomingMessage, res: ServerResponse) => {
    const url = req.url ?? "/";
    if (req.method === "GET" && url === "/api/health") {
      json(res, 200, { ok: true, agente: "ara181", porta: PORTA });
    } else if (req.method === "GET" && url === "/api/demo") {
      json(res, 200, demo());
    } else if (req.method === "POST" && url === "/api/avaliar") {
      let dados = "";
      req.on("data", (parte) => { dados += parte; });
      req.on("end", () => {
        try {
          json(res, 200, avaliar(JSON.parse(dados)));
        } catch (e) {
          json(res, 400, { erro: e instanceof Error ? e.message : String(e) });
        }
      });
    } else if (req.method === "GET" && url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(paginaHTML());
    } else {
      json(res, 404, { erro: "rota não encontrada" });
    }
  });
}

export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 181 Jardinagem do Zero em http://127.0.0.1:${PORTA} (só local, Ctrl+C para sair)`);
  });
}

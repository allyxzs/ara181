# ARA 181 — Jardinagem do Zero

![Demonstração do ARA 181](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 181 Jardinagem do Zero">

**A estufa de bolso de quem nunca plantou: o cantinho certo, a rega certa, a primeira colheita.**

O ARA 181 avalia se o seu cantinho serve para a planta escolhida — tomate, alface, manjericão, suculenta ou samambaia — a partir das horas de luz, do tamanho do vaso e do ritmo de rega. Devolve nota de prontidão, água por rega, solo recomendado e os primeiros passos. Local e privado, em TypeScript (Node 22+, type stripping) sem dependências, com interface escura premium de estufa: arcos de vidro, grade de canteiros e acento lima neon.

## O que ele faz

- **Nota do cantinho (0–100)** — luz, vaso e rega cruzados com as necessidades reais de cada planta.
- **Plano de rega calculado** — mililitros por rega e frequência ideal, sem encharcar nem deixar sede.
- **Solo e colheita** — mistura recomendada e prazo esperado para cada uma das 5 plantas.
- **Primeiros passos** — sequência prática de plantio e cuidado para quem está começando do zero.
- **Gráfico determinístico** — faixa de luz ideal de cada planta, gerado pelo próprio código.

## Demonstração (saída real, determinística e offline)

```console
$ ./bin/ara181 demo
ARA 181 · Jardinagem do Zero — Tomate cereja
nota do cantinho: 100/100 · pronto para plantar
luz ideal: 6–8 h/dia · água por rega: 1200 ml · regas ideais: 3x/semana
solo: terra vegetal + composto (2:1), pH 6,0–6,8, drenagem livre
colheita/uso: 60–80 dias após o transplante
recomendações:
  * Luz no ponto: 6 h/dia dentro da faixa ideal (6–8 h).
  * Vaso de 10 L comporta bem (mínimo 10 L); confira o furo de drenagem.
  * Ritmo de rega adequado (3x/semana; ideal 3x).
primeiros passos:
  1. Plante a muda enterrando o caule até as primeiras folhas: nascem raízes novas e a planta firma.
  2. Instale um tutor (estaca ou grade) já no plantio, sem machucar raízes depois.
  3. Regue na base, sem molhar as folhas, de manhã cedo.
  4. Retire os brotos laterais (desbrota) toda semana para concentrar energia nos frutos.
```

![Interface do ARA 181](assets/print.png)

![Gráfico do ARA 181](assets/grafico.svg)

## Como rodar

Pré-requisito: Node 22.18+ (type stripping nativo, sem build). Zero dependências — só a biblioteca padrão.

```console
./bin/ara181 demo                          # demonstração determinística
./bin/ara181 avaliar exemplo/planta.json   # comando principal no exemplo
./bin/ara181 grafico > assets/grafico.svg   # regenera o gráfico (byte a byte)
./bin/ara181 serve                         # interface em http://127.0.0.1:1810
make check                                 # testes + gráfico + demo + exemplo
```

## Formato de entrada (JSON)

```json
{"planta": "tomate", "luz_horas": 6, "vaso_litros": 10, "regas_semana": 3}
```

Campos: `planta` (`tomate`, `alface`, `manjericao`, `suculenta`, `samambaia`), `luz_horas` (0–14), `vaso_litros` e `regas_semana` (0–14). Veja `exemplo/planta.json`.

## API local

| Rota | O que devolve |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara181","porta":1810}` |
| `GET /api/demo` | resultado da demo em JSON |
| `POST /api/avaliar` | mesmo JSON de entrada do comando `avaliar` |

## Testes

```console
make test    # node --test (núcleo, gráfico e servidor)
make check   # testes + diff do gráfico + demo + exemplo
```

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:1810`, sem rede
externa, sem CDN, sem telemetria e sem dependências. Nada sai da sua
máquina; os dados de exemplo são fictícios e fixos.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).

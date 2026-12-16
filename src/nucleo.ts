// Núcleo do ARA 181 — Jardinagem do Zero.
// Avalia o cantinho (luz, vaso, rega) para a planta escolhida e devolve
// nota de prontidão, plano de rega e recomendações práticas.

export interface Pedido {
  planta: string;
  luz_horas: number;
  vaso_litros: number;
  regas_semana: number;
}

export interface Avaliacao {
  planta: string;
  nome: string;
  nota: number;
  veredito: string;
  luz_ideal: string;
  agua_ml_por_rega: number;
  regas_ideais_semana: number;
  solo: string;
  colheita: string;
  recomendacoes: string[];
  primeiros_passos: string[];
}

interface PlantaInfo {
  nome: string;
  luzMin: number;
  luzMax: number;
  regasIdeal: number;
  vasoMin: number;
  aguaPorLitroMl: number;
  solo: string;
  colheita: string;
  passos: string[];
}

export const CATALOGO: Record<string, PlantaInfo> = {
  tomate: {
    nome: "Tomate cereja", luzMin: 6, luzMax: 8, regasIdeal: 3, vasoMin: 10,
    aguaPorLitroMl: 120,
    solo: "terra vegetal + composto (2:1), pH 6,0–6,8, drenagem livre",
    colheita: "60–80 dias após o transplante",
    passos: [
      "Plante a muda enterrando o caule até as primeiras folhas: nascem raízes novas e a planta firma.",
      "Instale um tutor (estaca ou grade) já no plantio, sem machucar raízes depois.",
      "Regue na base, sem molhar as folhas, de manhã cedo.",
      "Retire os brotos laterais (desbrota) toda semana para concentrar energia nos frutos.",
    ],
  },
  alface: {
    nome: "Alface", luzMin: 4, luzMax: 6, regasIdeal: 5, vasoMin: 3,
    aguaPorLitroMl: 100,
    solo: "terra leve e rica em matéria orgânica, sempre úmida sem encharcar",
    colheita: "30–45 dias, colhendo folhas externas",
    passos: [
      "Semeie a 0,5 cm de profundidade e mantenha o solo úmido até germinar (5–10 dias).",
      "Desbaste deixando 20 cm entre plantas para a cabeça fechar.",
      "Em dias quentes, sombreie à tarde: alface espiga (floresce e amarga) com calor e sol forte.",
      "Colha as folhas externas e deixe o centro produzindo.",
    ],
  },
  manjericao: {
    nome: "Manjericão", luzMin: 5, luzMax: 7, regasIdeal: 4, vasoMin: 4,
    aguaPorLitroMl: 110,
    solo: "terra vegetal solta, drenagem boa, adubo orgânico leve a cada 30 dias",
    colheita: "folhas a partir de 30 dias, poda contínua",
    passos: [
      "Plante depois que o frio passar: manjericão odeia temperatura abaixo de 10 °C.",
      "Belisque as pontas toda semana para a planta ramificar em vez de espichar.",
      "Corte as flores assim que surgirem para manter o sabor das folhas.",
      "Regue quando a superfície do solo secar, sem deixar o vaso encharcado.",
    ],
  },
  suculenta: {
    nome: "Suculenta (echeveria)", luzMin: 4, luzMax: 6, regasIdeal: 1, vasoMin: 1,
    aguaPorLitroMl: 60,
    solo: "substrato arenoso bem drenante (terra + areia grossa 1:1)",
    colheita: "planta ornamental; mudas pelas folhas em 3–6 semanas",
    passos: [
      "Use vaso com furo e camada de drenagem: raiz de suculenta apodrece em solo molhado.",
      "Regue só quando o solo estiver seco até o fundo (teste do palito).",
      "Se a planta espichar procurando luz, aproxime da janela aos poucos.",
      "Folha que cai vira muda: apoie sobre o substrato seco e espere enraizar.",
    ],
  },
  samambaia: {
    nome: "Samambaia", luzMin: 2, luzMax: 4, regasIdeal: 4, vasoMin: 5,
    aguaPorLitroMl: 130,
    solo: "terra rica em matéria orgânica, úmida e ácida leve",
    colheita: "planta ornamental de sombra e umidade",
    passos: [
      "Luz indireta brilhante: sol direto queima as folhas rendadas.",
      "Mantenha o solo úmido e borrife as folhas em dias secos.",
      "Evite vento e ar-condicionado direto, que ressecam as pontas.",
      "Pode as folhas secas na base para estimular brotos novos.",
    ],
  },
};

function validar(p: Pedido): PlantaInfo {
  const info = CATALOGO[p.planta];
  if (!info) {
    throw new Error(`planta desconhecida "${p.planta}" (use ${Object.keys(CATALOGO).join(", ")})`);
  }
  if (!(p.luz_horas >= 0 && p.luz_horas <= 14)) throw new Error("luz_horas deve ficar entre 0 e 14");
  if (!(p.vaso_litros > 0 && p.vaso_litros <= 200)) throw new Error("vaso_litros deve ficar entre 0 e 200");
  if (!(p.regas_semana >= 0 && p.regas_semana <= 14)) throw new Error("regas_semana deve ficar entre 0 e 14");
  return info;
}

export function avaliar(p: Pedido): Avaliacao {
  const info = validar(p);
  let nota = 100;
  const rec: string[] = [];

  if (p.luz_horas < info.luzMin) {
    const falta = info.luzMin - p.luz_horas;
    nota -= Math.min(45, falta * 12);
    rec.push(`Luz curta: faltam ${falta} h/dia. Mova o vaso para a janela mais clara ou complemente com lâmpada de cultivo a 20–30 cm.`);
  } else if (p.luz_horas > info.luzMax + 2) {
    nota -= 15;
    rec.push("Sol demais para esta planta: sombreie nas horas mais quentes (11h–15h) ou afaste da vidraça.");
  } else {
    rec.push(`Luz no ponto: ${p.luz_horas} h/dia dentro da faixa ideal (${info.luzMin}–${info.luzMax} h).`);
  }

  if (p.vaso_litros < info.vasoMin) {
    nota -= 25;
    rec.push(`Vaso pequeno: o mínimo confortável é ${info.vasoMin} L. Raiz apertada = planta sedenta e travada.`);
  } else {
    rec.push(`Vaso de ${p.vaso_litros} L comporta bem (mínimo ${info.vasoMin} L); confira o furo de drenagem.`);
  }

  const difRega = p.regas_semana - info.regasIdeal;
  if (difRega < 0) {
    nota -= Math.min(30, -difRega * 10);
    rec.push(`Rega pouca: suba para ${info.regasIdeal}x por semana e confira a umidade com o dedo a 2 cm de profundidade.`);
  } else if (difRega > 1) {
    nota -= Math.min(30, (difRega - 1) * 10);
    rec.push(`Rega demais mata mais que seca: reduza para ${info.regasIdeal}x por semana e deixe a superfície secar entre regas.`);
  } else {
    rec.push(`Ritmo de rega adequado (${p.regas_semana}x/semana; ideal ${info.regasIdeal}x).`);
  }

  nota = Math.max(0, Math.round(nota));
  const veredito = nota >= 85 ? "pronto para plantar"
    : nota >= 65 ? "vai bem com os ajustes acima"
    : nota >= 40 ? "risco alto — ajuste luz, vaso ou rega antes"
    : "este cantinho não serve para esta planta (troque a planta ou o lugar)";

  return {
    planta: p.planta,
    nome: info.nome,
    nota,
    veredito,
    luz_ideal: `${info.luzMin}–${info.luzMax} h/dia`,
    agua_ml_por_rega: Math.round(p.vaso_litros * info.aguaPorLitroMl),
    regas_ideais_semana: info.regasIdeal,
    solo: info.solo,
    colheita: info.colheita,
    recomendacoes: rec,
    primeiros_passos: info.passos,
  };
}

// Demo determinística: tomate cereja, 6 h de luz, vaso de 10 L, 3 regas/semana.
export function demo(): Avaliacao {
  return avaliar({ planta: "tomate", luz_horas: 6, vaso_litros: 10, regas_semana: 3 });
}

export function formatar(a: Avaliacao): string {
  const linhas = [
    `ARA 181 · Jardinagem do Zero — ${a.nome}`,
    `nota do cantinho: ${a.nota}/100 · ${a.veredito}`,
    `luz ideal: ${a.luz_ideal} · água por rega: ${a.agua_ml_por_rega} ml · regas ideais: ${a.regas_ideais_semana}x/semana`,
    `solo: ${a.solo}`,
    `colheita/uso: ${a.colheita}`,
    "recomendações:",
    ...a.recomendacoes.map((r) => `  * ${r}`),
    "primeiros passos:",
    ...a.primeiros_passos.map((p, i) => `  ${i + 1}. ${p}`),
  ];
  return linhas.join("\n") + "\n";
}

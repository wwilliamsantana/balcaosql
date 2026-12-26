export type Celula = string | number | bigint | boolean | null | { decimal: string };
export type DadosConsulta = { colunas: string[]; linhas: Celula[][] };

function normalizar(valor: Celula): string {
  if (typeof valor === "string") return JSON.stringify(valor);
  if (valor === null || typeof valor === "boolean") return String(valor);
  if (typeof valor === "bigint") return String(valor) + ".00";
  const texto = typeof valor === "object" ? valor.decimal : String(valor);
  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(texto);
  if (!match) return typeof valor === "number" ? valor.toFixed(2) : texto;
  const [, sinal, inteiro, fracao = ""] = match;
  const centavos = BigInt(inteiro) * 100n + BigInt(fracao.padEnd(2, "0").slice(0, 2))
    + (Number(fracao[2] ?? 0) >= 5 ? 1n : 0n);
  return (centavos > 0n ? sinal : "") + String(centavos / 100n) + "." + String(centavos % 100n).padStart(2, "0");
}

export function comparar(obtido: DadosConsulta, esperado: DadosConsulta, exigirOrdem: boolean) {
  if (obtido.colunas.length !== esperado.colunas.length) {
    return `O esperado são ${esperado.colunas.length} colunas. Veio ${obtido.colunas.length}.`;
  }
  if (obtido.linhas.length !== esperado.linhas.length) {
    return `O esperado são ${esperado.linhas.length} linhas. Veio ${obtido.linhas.length}. Revise filtros e duplicatas.`;
  }
  const chaves = (dados: DadosConsulta) => dados.linhas.map(linha => JSON.stringify(linha.map(normalizar)));
  const atuais = chaves(obtido);
  const corretas = chaves(esperado);
  if (atuais.every((linha, i) => linha === corretas[i])) return null;
  corretas.sort();
  if (!atuais.sort().every((linha, i) => linha === corretas[i])) {
    return "Há valores diferentes. Revise conversões e textos vazios.";
  }
  return exigirOrdem ? "Os dados estão certos, mas fora de ordem." : null;
}


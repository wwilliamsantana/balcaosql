import type { Celula } from "../corretor/comparar";
import { conectarBanco } from "./banco";

export type Resultado = { colunas: string[]; linhas: string[][]; total: number };

async function consultarDados(texto: string, limite: number) {
  const sql = texto.trim();
  // Ignore literais, identificadores e comentários ao verificar o separador.
  const estrutura = sql.replace(/'(?:''|[^'])*'|"(?:""|[^"])*"|--[^\n]*|\/\*[\s\S]*?\*\//g, " ");
  if (!/^\s*(SELECT|WITH)\b/i.test(estrutura) || estrutura.trim().replace(/;$/, "").includes(";")) {
    throw new Error("Use uma única consulta SELECT ou WITH.");
  }
  const banco = await conectarBanco();
  const tabela = await banco.query(sql);
  const campos = tabela.schema.fields;
  const linhas = Array.from({ length: Math.min(limite, tabela.numRows) }, (_, i) =>
    campos.map((campo, j): Celula => {
      const valor = tabela.getChildAt(j)?.get(i);
      if (valor == null) return null;
      if (campo.type.typeId === 7) {
        const inteiro = String(valor);
        const escala = Number(campo.type.scale);
        if (escala > 0) {
          const digitos = inteiro.replace(/^-/, "").padStart(escala + 1, "0");
          return { decimal: (inteiro.startsWith("-") ? "-" : "") + digitos.slice(0, -escala) + "." + digitos.slice(-escala) };
        }
        return { decimal: inteiro };
      }
      if (typeof valor === "bigint" || typeof valor === "number" || typeof valor === "boolean") return valor;
      return String(valor);
    })
  );
  return { colunas: campos.map(campo => campo.name), linhas, total: tabela.numRows };
}

export function executarConsulta(texto: string) {
  return consultarDados(texto, Infinity);
}

export async function consultar(texto: string): Promise<Resultado> {
  const dados = await consultarDados(texto, 100);
  return { ...dados, linhas: dados.linhas.map(linha => linha.map(valor =>
    valor === null ? "NULL" : typeof valor === "object" ? valor.decimal : String(valor)
  )) };
}

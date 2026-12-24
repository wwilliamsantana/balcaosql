import { conectarBanco } from "./banco";

export type Resultado = { colunas: string[]; linhas: string[][]; total: number };

export async function consultar(texto: string): Promise<Resultado> {
  const banco = await conectarBanco();
  const sql = texto.trim().replace(/;$/, "");
  // Ignore literais, identificadores e comentários ao verificar o separador.
  const estrutura = sql.replace(/'(?:''|[^'])*'|"(?:""|[^"])*"|--[^\n]*|\/\*[\s\S]*?\*\//g, " ");
  if (!/^\s*(SELECT|WITH)\b/i.test(estrutura) || estrutura.includes(";")) {
    throw new Error("Use uma única consulta SELECT ou WITH.");
  }
  const tabela = await banco.query(sql);
  const campos = tabela.schema.fields;
  const linhas = Array.from({ length: Math.min(100, tabela.numRows) }, (_, i) =>
    campos.map((campo, j) => {
      const valor = tabela.getChildAt(j)?.get(i);
      if (valor == null) return "NULL";
      if (campo.type.typeId === 7) {
        const inteiro = String(valor);
        const escala = Number(campo.type.scale);
        if (escala > 0) {
          const digitos = inteiro.replace(/^-/, "").padStart(escala + 1, "0");
          return (inteiro.startsWith("-") ? "-" : "") + digitos.slice(0, -escala) + "." + digitos.slice(-escala);
        }
      }
      return String(valor);
    })
  );
  return { colunas: campos.map(campo => campo.name), linhas, total: tabela.numRows };
}

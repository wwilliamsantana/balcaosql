import { executarConsulta } from "../db/consultar";
import { comparar } from "./comparar";

export async function corrigir(consulta: string, referencia: string, missao: number) {
  let obtido;
  try {
    obtido = await executarConsulta(consulta);
  } catch (erro) {
    return { correta: false as const, mensagem: "A consulta não rodou. Confira os nomes e a pontuação.",
      detalhe: erro instanceof Error ? erro.message : String(erro) };
  }
  const esperado = await executarConsulta(referencia);
  const mensagem = comparar(obtido, esperado, missao === 2);
  return mensagem ? { correta: false as const, mensagem } : { correta: true as const };
}

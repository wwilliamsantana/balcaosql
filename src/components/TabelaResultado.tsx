import type { Resultado } from "../lib/db/consultar";

export function TabelaResultado({ resultado }: { resultado: Resultado }) {
  return <><p>{resultado.total === 0 ? "A consulta não retornou linhas." :
    resultado.total > 100 ? `Primeiras 100 de ${resultado.total} linhas.` : `${resultado.total} linha(s).`}</p>
    <div className="rolagem" role="region" aria-label="Tabela de resultados" tabIndex={0}><table><thead><tr>{resultado.colunas.map((nome, i) =>
      <th key={i} scope="col">{nome}</th>)}</tr></thead><tbody>{resultado.linhas.map((linha, i) =>
      <tr key={i}>{linha.map((valor, j) => <td key={j}>{valor}</td>)}</tr>)}</tbody></table></div></>;
}

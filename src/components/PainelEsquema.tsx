import { esquemas } from "../lib/db/esquemas";

export function PainelEsquema() {
  return <section className="painel"><h2>Tabelas da loja</h2>
    {Object.entries(esquemas).map(([nome, esquema]) => <details key={nome} open={nome === "vendas"}>
      <summary>{nome}</summary><ul>{esquema.split(", ").map(coluna => <li key={coluna}>{coluna}</li>)}</ul>
    </details>)}
  </section>;
}

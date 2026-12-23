"use client";

import { useEffect, useState } from "react";
import { conectarBanco } from "../lib/db/banco";

const consulta = "SELECT nome, categoria FROM produtos ORDER BY id_produto LIMIT 3;";
type Produto = { nome: string; categoria: string };

export function AmostraBanco() {
  const [linhas, setLinhas] = useState<Produto[]>([]);
  const [erro, setErro] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativa = true;
    async function carregar() {
      const banco = await conectarBanco();
      const tabela = await banco.query(consulta);
      if (ativa) setLinhas(tabela.toArray().map(linha => ({
        nome: String(linha.nome), categoria: String(linha.categoria),
      })));
    }
    carregar().catch(() => { if (ativa) setErro(true); });
    return () => { ativa = false; };
  }, [tentativa]);

  return <section aria-label="Amostra dos produtos">
    <h2>Amostra dos produtos</h2>
    <pre><code>{consulta}</code></pre>
    <div aria-live="polite">
      {erro ? <><p>Não foi possível preparar os dados da loja.</p>
        <button className="cta" onClick={() => { setErro(false); setTentativa(t => t + 1); }}>Tentar de novo</button></>
        : linhas.length ? <table className="w-full text-left"><thead><tr><th>nome</th><th>categoria</th></tr></thead>
          <tbody>{linhas.map(linha => <tr key={linha.nome}><td>{linha.nome}</td><td>{linha.categoria}</td></tr>)}</tbody></table>
        : <p>Preparando os dados da loja...</p>}
    </div>
  </section>;
}

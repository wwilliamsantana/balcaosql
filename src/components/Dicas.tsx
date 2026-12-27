"use client";

import { dicas } from "../content/dicas";
import { salvarMissao, useProgresso } from "../hooks/useProgresso";

export function Dicas({ missao, referencia }: { missao: number; referencia: string }) {
  const item = useProgresso()[missao];
  const abertas = item?.dicasAbertas ?? 0;
  const dica = dicas[missao - 1];
  return <section className="painel"><h2>Dicas</h2>
    {abertas >= 1 && <p><strong>Raciocínio</strong><br/>{dica.raciocinio}</p>}
    {abertas >= 2 && <p><strong>Comandos</strong><br/>{dica.comandos}</p>}
    {abertas >= 3 && <pre>{dica.esqueleto}</pre>}
    {abertas < 3 && <button className="cta" onClick={() =>
      salvarMissao(missao, { dicasAbertas: abertas === 0 ? 1 : abertas === 1 ? 2 : 3 })}>
      {["Preciso de um empurrão", "Qual comando usar?", "Mostrar o esqueleto"][abertas]}
    </button>}
    {item?.concluida && <details><summary>Ver uma solução</summary><pre>{referencia}</pre></details>}
  </section>;
}

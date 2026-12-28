"use client";
import { useProgresso } from "../../hooks/useProgresso";
import Link from "next/link";
import { Cabecalho } from "../../components/Cabecalho";
import { missoes } from "../../content/missoes";

export default function Lista() {
  const progresso = useProgresso();
  const concluidas = missoes.filter(m => progresso[m.id]?.concluida).length;
  const proxima = missoes.find(m => !progresso[m.id]?.concluida);
  return <><Cabecalho concluidas={concluidas}/><main id="conteudo" tabIndex={-1}><h1 className="sr-only">Missões</h1>
    <section className="banner spread">{proxima ? <><div>{concluidas ? "Continue de onde parou" : "Comece por aqui"} · Missão {proxima.id}<h2>{proxima.titulo}</h2></div><Link className="cta" href={`/missoes/${proxima.id}`}>Resolver missão</Link></> : <h2>Todas as missões concluídas!</h2>}</section>
    <div className="grid">{["Fácil","Médio","Difícil"].map(nivel => {
      const grupo = missoes.filter(m => m.nivel === nivel);
      return <section key={nivel}><h2 className="group spread">{nivel}<small>{grupo.filter(m => progresso[m.id]?.concluida).length} de {grupo.length}</small></h2>
        {grupo.map(m => <Link key={m.id} className="card" href={`/missoes/${m.id}`}>
          <small className="spread">Missão {m.id}<span>{progresso[m.id]?.concluida ? "✓ Concluída" : "Em aberto"}</span></small><h3>{m.titulo}</h3><p>{m.tema}</p>
        </Link>)}</section>;
    })}</div>
  </main></>;
}

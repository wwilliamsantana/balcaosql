import Link from "next/link";
import { Cabecalho } from "../../components/Cabecalho";
import { missoes } from "../../content/missoes";

export default function Lista() {
  return <><Cabecalho lista/><main><h1 className="sr-only">Missões</h1>
    <section className="dark banner spread"><div>Comece por aqui · Missão 1<h2>{missoes[0].titulo}</h2></div>
      <Link className="cta" href="/missoes/1">Resolver missão</Link></section>
    <div className="grid">{["Fácil","Médio","Difícil"].map(nivel => {
      const grupo = missoes.filter(m => m.nivel === nivel);
      return <section key={nivel}><h2 className="group spread">{nivel}<small>0 de {grupo.length}</small></h2>
        {grupo.map(m => <Link key={m.id} className="card" href={`/missoes/${m.id}`}>
          <small className="spread">Missão {m.id}<span>Em aberto</span></small><h3>{m.titulo}</h3><p>{m.tema}</p>
        </Link>)}</section>;
    })}</div>
  </main></>;
}

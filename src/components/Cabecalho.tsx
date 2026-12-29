import { missoes } from "../content/missoes";
import Link from "next/link";

export function Cabecalho({ concluidas }: { concluidas?: number }) {
  return <header><a className="pular" href="#conteudo">Pular para o conteúdo</a><Link href="/" className="brand">Balcão SQL</Link>
    {concluidas !== undefined ? <span>{concluidas} de {missoes.length} missões concluídas</span> : <Link href="/missoes">Ver missões</Link>}
  </header>;
}


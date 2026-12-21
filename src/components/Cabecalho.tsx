import Link from "next/link";

export function Cabecalho({ lista = false }: { lista?: boolean }) {
  return <header><Link href="/" className="brand">Balcão SQL</Link>
    {lista ? <span>0 de 8 missões concluídas</span> : <Link href="/missoes">Ver missões</Link>}
  </header>;
}

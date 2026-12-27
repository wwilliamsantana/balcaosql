import Link from "next/link";

export function Cabecalho({ concluidas }: { concluidas?: number }) {
  return <header><Link href="/" className="brand">Balcão SQL</Link>
    {concluidas !== undefined ? <span>{concluidas} de 8 missões concluídas</span> : <Link href="/missoes">Ver missões</Link>}
  </header>;
}


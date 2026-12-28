import { Dicas } from "../../../components/Dicas";
import { objetivos } from "../../../content/objetivos";
import { Editor } from "../../../components/Editor";
import { PainelEsquema } from "../../../components/PainelEsquema";
import Link from "next/link";
import { notFound } from "next/navigation";
import { missoes } from "../../../content/missoes";
import { Cabecalho } from "../../../components/Cabecalho";

export const dynamicParams = false;
export function generateStaticParams() {
  return missoes.map(m => ({ id: String(m.id) }));
}
export default async function Missao({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const missao = missoes.find(m => String(m.id) === id);
  if (!missao) notFound();
  const objetivo = objetivos[missao.id - 1];
  return <><Cabecalho/><main id="conteudo" tabIndex={-1} className="bancada"><aside><section className="painel"><span className="tag">Missão {id} · {missao.nivel}</span>
    <h1>{missao.titulo}</h1><p className="lead">{missao.tema}</p><p>{objetivo.objetivo}</p><p>Colunas esperadas: <code>{objetivo.colunas}</code></p><Link href="/missoes">Voltar às missões</Link>
  </section><Dicas missao={missao.id} referencia={objetivo.referencia}/><PainelEsquema/></aside><Editor key={id} missao={missao.id} referencia={objetivo.referencia}/></main></>;
}

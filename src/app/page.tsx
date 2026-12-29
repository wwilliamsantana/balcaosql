import { missoes } from "../content/missoes";
import { Comecar } from "../components/Comecar";
import { Cabecalho } from "../components/Cabecalho";

export default function Inicio() {
  return <><Cabecalho/><main id="conteudo" tabIndex={-1}>
    <section className="hero"><div>
      <span className="tag">Treino de SQL no navegador</span>
      <h1>Ajude o dono da loja a entender os próprios dados.</h1>
      <p className="lead">Ele tem perguntas e uma base cheia de erros. Você tem um editor SQL. Resolva {missoes.length} missões, da mais simples à mais difícil.</p>
      <div className="actions"><Comecar/>Sem cadastro e sem instalar nada</div>
    </div><aside className="query-preview">
      <p className="quote"><strong>Dono da loja</strong> “Qual produto está me dando prejuízo?”</p>
      <pre><b>SELECT</b> nome, sum(...) <b>AS</b> lucro{"\n"}<b>FROM</b> itens_venda <b>JOIN</b> produtos ...{"\n"}<b>HAVING</b> lucro &lt; 0;</pre>
      <code className="sample spread">Bermuda Sarja<span>-10,10</span></code>
    </aside></section>
    <section className="grid examples" aria-label="Problemas nos dados">{[
      ["Preços como texto", '"119,90"'], ["Datas em dois formatos", "2026-03-15 e 15/03/2026"], ["Categorias bagunçadas", 'Camisa, " camisa "']
    ].map(([titulo, exemplo]) => <article className="card" key={titulo}><strong>{titulo}</strong><br/><code>{exemplo}</code></article>)}</section>
  </main></>;
}


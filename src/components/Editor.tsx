"use client";
import { missoes } from "../content/missoes";

import { useEffect, useRef, useState } from "react";
import { EditorView, keymap } from "@codemirror/view";
import { history, historyKeymap, defaultKeymap } from "@codemirror/commands";
import { sql } from "@codemirror/lang-sql";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { tags } from "@lezer/highlight";
import { conectarBanco } from "../lib/db/banco";
import { consultar, type Resultado } from "../lib/db/consultar";
import Link from "next/link";
import { consultaInicial, lerMissao, salvarMissao } from "../hooks/useProgresso";
import { corrigir } from "../lib/corretor/corrigir";
import { TabelaResultado } from "./TabelaResultado";

export function Editor({ missao, referencia }: { missao: number; referencia: string }) {
  const proxima = missoes[missoes.findIndex(item => item.id === missao) + 1];
  const host = useRef<HTMLDivElement>(null);
  const editor = useRef<EditorView | null>(null);
  const acao = useRef<HTMLButtonElement>(null);
  const [banco, setBanco] = useState<"carregando" | "pronto" | "falhou">("carregando");
  const [tentativa, repetir] = useState(0);
  const [ocupado, setOcupado] = useState(false);
  const [resultado, setResultado] = useState<Resultado>();
  const [correcao, setCorrecao] = useState<Awaited<ReturnType<typeof corrigir>>>();
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;
    conectarBanco().then(() => { if (ativo) setBanco("pronto"); },
      () => { if (ativo) setBanco("falhou"); });
    return () => { ativo = false; };
  }, [tentativa]);

  useEffect(() => {
    const progresso = lerMissao(missao);
    const view = new EditorView({
      parent: host.current!,
      doc: progresso?.ultimaConsulta ?? consultaInicial,
      extensions: [EditorView.updateListener.of(atualizacao => {
        if (atualizacao.docChanged) salvarMissao(missao, { ultimaConsulta: atualizacao.state.doc.toString() });
      }), sql(), history(), EditorView.lineWrapping,
        EditorView.contentAttributes.of({ "aria-label": "Consulta SQL" }),
        keymap.of([{ key: "Mod-Enter", run: () => { acao.current?.click(); return true; } },
          ...defaultKeymap, ...historyKeymap]),
        syntaxHighlighting(HighlightStyle.define([
          { tag: tags.keyword, color: "#9db8ff" }, { tag: tags.string, color: "#ffd45c" }
        ])),
        EditorView.theme({ "&": { backgroundColor: "#14201d", color: "#eff4f2" },
          ".cm-content": { minHeight: "10rem", caretColor: "white" },
          ".cm-scroller": { fontFamily: '"JetBrains Mono Variable", monospace' }
        }, { dark: true })]
    });
    editor.current = view;
    return () => { editor.current = null; view.destroy(); };
  }, [missao]);

  async function executar(enviar: boolean) {
    if (!editor.current || ocupado) return;
    setOcupado(true); setErro(""); setCorrecao(undefined);
    setResultado(undefined);
    try {
      const consulta = editor.current.state.doc.toString();
      if (enviar) {
        const avaliacao = await corrigir(consulta, referencia, missao);
        if (avaliacao.correta) salvarMissao(missao, { concluida: true });
        setCorrecao(avaliacao);
      }
      else setResultado(await consultar(consulta));
    }
    catch (e) { setErro(e instanceof Error ? e.message : String(e)); }
    finally { setOcupado(false); }
  }

  return <div className="area-sql"><section className="editor-sql" aria-label="Editor SQL">
    <div ref={host}/><div className="comandos"><small><kbd>Ctrl / ⌘ + Enter</kbd></small>
      <button ref={acao} className="cta" disabled={banco !== "pronto" || ocupado} onClick={() => executar(false)}>Executar</button>
      <button className="cta" disabled={banco !== "pronto" || ocupado} onClick={() => executar(true)}>Enviar resposta</button></div>
  </section><section className="painel" aria-live="polite"><h2>Resultado</h2>
    {banco === "falhou" ? <><p>Não foi possível preparar os dados da loja.</p>
      <button className="cta" onClick={() => { setBanco("carregando"); repetir(n => n + 1); }}>Tentar de novo</button></>
      : banco === "carregando" ? <p>Preparando os dados da loja...</p>
      : ocupado ? <p>Executando consulta...</p> : erro ? <><p>A consulta não rodou. Confira os nomes e a pontuação.</p><pre>{erro}</pre></>
      : resultado ? <TabelaResultado resultado={resultado}/> : <p>Execute uma consulta para ver as linhas aqui.</p>}
  </section><div aria-live="polite">
    {correcao && <section className={correcao.correta ? "painel sucesso" : "painel"}><h2>{correcao.correta ? "Resposta correta! Objetivo alcançado." : "Revise sua resposta"}</h2>
      {correcao.correta && <Link href={proxima ? `/missoes/${proxima.id}` : "/missoes"}>{proxima ? "Próxima missão" : "Ver missões"}</Link>}
      {!correcao.correta && <><p>{correcao.mensagem}</p>{correcao.detalhe && <pre>{correcao.detalhe}</pre>}</>}
    </section>}
  </div></div>;
}


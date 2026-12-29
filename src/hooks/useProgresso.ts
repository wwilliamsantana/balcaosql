"use client";
import { missoes as catalogo } from "../content/missoes";

import { useSyncExternalStore } from "react";

type Missao = { concluida: boolean; dicasAbertas: 0 | 1 | 2 | 3; ultimaConsulta: string };
type Progresso = { versao: 1; missoes: Record<number, Missao> };
const chave = "balcao-sql:progresso";
export const consultaInicial = "SELECT *\nFROM vendas\nLIMIT 5;";
const inicial = { concluida: false, dicasAbertas: 0, ultimaConsulta: consultaInicial } satisfies Missao;
const vazio = '{"versao":1,"missoes":{}}';
let memoria: string | undefined;
const ouvintes = new Set<() => void>();

function ler() {
  if (memoria !== undefined) return memoria;
  try { return localStorage.getItem(chave) ?? vazio; } catch { return vazio; }
}

function interpretar(texto: string): Progresso {
  try {
    const dados = JSON.parse(texto);
    if (dados?.versao === 1 && dados.missoes && typeof dados.missoes === "object") {
      const missoes: Progresso["missoes"] = {};
      for (const { id } of catalogo) {
        const item = dados.missoes[id];
        if (!item) continue;
        const dicas = item.dicasAbertas;
        missoes[id] = {
          concluida: item.concluida === true,
          dicasAbertas: dicas === 1 || dicas === 2 || dicas === 3 ? dicas : 0,
          ultimaConsulta: typeof item.ultimaConsulta === "string" ? item.ultimaConsulta : "",
        };
      }
      return { versao: 1, missoes };
    }
  } catch { /* Dados locais inválidos. */ }
  return { versao: 1, missoes: {} };
}

function inscrever(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  window.addEventListener("storage", ouvinte);
  return () => { ouvintes.delete(ouvinte); window.removeEventListener("storage", ouvinte); };
}

export function useProgresso() {
  return interpretar(useSyncExternalStore(inscrever, ler, () => vazio)).missoes;
}

export function lerMissao(id: number) {
  return interpretar(ler()).missoes[id];
}

export function salvarMissao(id: number, campos: Partial<Missao>) {
  const dados = interpretar(ler());
  dados.missoes[id] = { ...(dados.missoes[id] ?? inicial), ...campos };
  const texto = JSON.stringify(dados);
  try { localStorage.setItem(chave, texto); memoria = undefined; } catch { memoria = texto; }
  ouvintes.forEach(ouvinte => ouvinte());
}





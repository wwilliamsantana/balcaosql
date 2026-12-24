import type { AsyncDuckDBConnection } from "@duckdb/duckdb-wasm";

import { esquemas } from "./esquemas";
async function iniciarBanco() {
  const duckdb = await import("@duckdb/duckdb-wasm");
  const bundle = await duckdb.selectBundle({
    mvp: { mainModule: "/duckdb/duckdb-mvp.wasm", mainWorker: "/duckdb/duckdb-browser-mvp.worker.js" },
    eh: { mainModule: "/duckdb/duckdb-eh.wasm", mainWorker: "/duckdb/duckdb-browser-eh.worker.js" },
  });
  const worker = new Worker(bundle.mainWorker!);
  const banco = new duckdb.AsyncDuckDB(new duckdb.VoidLogger(), worker);
  try {
    await banco.instantiate(bundle.mainModule);
    const conexao = await banco.connect();
    for (const [nome, esquema] of Object.entries(esquemas)) {
      const arquivo = nome + ".csv";
      const resposta = await fetch("/data/" + arquivo);
      if (!resposta.ok) throw new Error("Falha ao carregar " + arquivo);
      await banco.registerFileBuffer(arquivo, new Uint8Array(await resposta.arrayBuffer()));
      await conexao.query(`CREATE TABLE ${nome} (${esquema})`);
      await conexao.query(`COPY ${nome} FROM '${arquivo}' (FORMAT CSV, HEADER TRUE, DELIMITER ',')`);
      await banco.dropFile(arquivo);
    }
    return conexao;
  } catch (erro) {
    await banco.terminate();
    throw erro;
  }
}

let inicializacao: Promise<AsyncDuckDBConnection> | undefined;
export function conectarBanco() {
  inicializacao ??= iniciarBanco().catch(erro => {
    inicializacao = undefined;
    throw erro;
  });
  return inicializacao;
}



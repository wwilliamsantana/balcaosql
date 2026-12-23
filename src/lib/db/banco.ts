import type { AsyncDuckDBConnection } from "@duckdb/duckdb-wasm";

const esquemas = {
  produtos: "id_produto INTEGER, nome VARCHAR, categoria VARCHAR, preco_custo VARCHAR, preco_venda VARCHAR",
  clientes: "id_cliente INTEGER, nome VARCHAR, telefone VARCHAR, cidade VARCHAR",
  vendas: "id_venda INTEGER, id_cliente INTEGER, data_venda VARCHAR, canal VARCHAR",
  itens_venda: "id_item INTEGER, id_venda INTEGER, id_produto INTEGER, quantidade INTEGER, preco_unitario VARCHAR",
};

async function iniciarBanco() {
  const duckdb = await import("@duckdb/duckdb-wasm");
  const worker = new Worker("/duckdb/duckdb-browser-mvp.worker.js");
  const banco = new duckdb.AsyncDuckDB(new duckdb.VoidLogger(), worker);
  try {
    await banco.instantiate("/duckdb/duckdb-mvp.wasm");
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

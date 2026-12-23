import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("public/duckdb", { recursive: true });
for (const arquivo of ["duckdb-mvp.wasm", "duckdb-browser-mvp.worker.js"]) {
  copyFileSync("node_modules/@duckdb/duckdb-wasm/dist/" + arquivo, "public/duckdb/" + arquivo);
}

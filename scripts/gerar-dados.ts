import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

type Linha = (number | string)[];
const destino = resolve("public/data");
mkdirSync(destino, { recursive: true });

let estado = 2026;
function sortear(limite: number) {
  estado = (Math.imul(1664525, estado) + 1013904223) >>> 0;
  return Math.floor((estado / 2 ** 32) * limite);
}

function gravar(nome: string, cabecalho: string, linhas: Linha[]) {
  const registros = linhas.map(linha => linha.map(valor =>
    typeof valor === "number" ? valor : '"' + valor.replaceAll('"', '""') + '"'
  ).join(","));
  writeFileSync(resolve(destino, nome + ".csv"), [cabecalho, ...registros, ""].join("\n"));
}

const categorias = ["Bermuda", "Camisa", "Vestido", "Saia", "Blusa", "Calça"];
const modelos = ["Sarja", "Linho", "Classic", "Solar", "Brisa", "Íris", "Flor", "Lua", "Serra", "Mar"];
const moeda = (centavos: number) => (centavos / 100).toFixed(2).replace(".", ",");
const preco = (id: number) => 2990 + id * 211;
const produtos = Array.from({ length: 60 }, (_, i) => {
  const id = i + 1;
  const categoria = categorias[i % categorias.length];
  const modelo = Math.floor(i / categorias.length);
  const variantes = [categoria, categoria.toUpperCase(), " " + categoria.toLowerCase() + " "];
  return [id, categoria + " " + modelos[modelo], variantes[modelo % 3],
    moeda(id === 1 ? preco(id) + 1010 : preco(id) - 1200), moeda(preco(id))];
});
gravar("produtos", "id_produto,nome,categoria,preco_custo,preco_venda", produtos);

const cidades = ["Recife", "Olinda", "Caruaru", "Paulista"];
const clientes = Array.from({ length: 300 }, (_, i) => {
  const pessoa = i >= 290 ? i - 290 : i;
  return [i + 1, "Cliente " + (pessoa + 1), String(81990000000 + pessoa),
    i % 17 === 0 ? "" : cidades[sortear(cidades.length)]];
});
gravar("clientes", "id_cliente,nome,telefone,cidade", clientes);

const canais = [...Array<string>(1184).fill("loja"), ...Array<string>(689).fill("online"), ...Array<string>(127).fill("")];
for (let i = canais.length - 1; i > 0; i--) {
  const j = sortear(i + 1);
  [canais[i], canais[j]] = [canais[j], canais[i]];
}
const clientesAtivos = clientes.map(linha => Number(linha[0])).filter(id => id !== 289 && id !== 290);
const vendas = canais.map((canal, i) => {
  // O cliente 290 fez apenas uma compra, em janeiro. O 289 nunca comprou.
  const cliente = i === 0 ? 290 : clientesAtivos[sortear(clientesAtivos.length)];
  const data = new Date(Date.UTC(2026, 0, 1 + (i % 365))).toISOString().slice(0, 10);
  return [i + 1, cliente, i % 2 ? data.split("-").reverse().join("/") : data, canal];
});
gravar("vendas", "id_venda,id_cliente,data_venda,canal", vendas);

const itens: Linha[] = Array.from({ length: 4450 }, (_, i) => {
  // Uma unidade da Bermuda Sarja gera exatamente R$ 10,10 de prejuízo.
  const produto = i === 0 ? 1 : 2 + sortear(59);
  return [i + 1, i < 2000 ? i + 1 : 1 + sortear(2000), produto,
    i === 0 ? 1 : 1 + sortear(3), moeda(preco(produto))];
});
gravar("itens_venda", "id_item,id_venda,id_produto,quantidade,preco_unitario", [...itens, ...itens.slice(0, 50)]);


import { novosDesafios } from "./novosDesafios";

export const objetivos = [
  {
    "objetivo": "Quantas vendas a loja registrou?",
    "colunas": "total",
    "referencia": "SELECT COUNT(*) AS total FROM vendas;"
  },
  {
    "objetivo": "Os 5 produtos mais caros, do maior para o menor preço",
    "colunas": "nome, preco_venda",
    "referencia": "SELECT nome, preco_venda FROM produtos\nORDER BY CAST(REPLACE(preco_venda, ',', '.') AS DECIMAL(10,2)) DESC LIMIT 5;"
  },
  {
    "objetivo": "Quantas vendas por canal? Sem canal = \"não informado\"",
    "colunas": "canal, total",
    "referencia": "SELECT COALESCE(NULLIF(TRIM(canal), ''), 'não informado') AS canal, COUNT(*) AS total\nFROM vendas GROUP BY 1;"
  },
  {
    "objetivo": "Quantas categorias existem de verdade?",
    "colunas": "total",
    "referencia": "SELECT COUNT(DISTINCT LOWER(TRIM(categoria))) AS total FROM produtos;"
  },
  {
    "objetivo": "Quais telefones estão em mais de um cadastro?",
    "colunas": "telefone, total",
    "referencia": "SELECT telefone, COUNT(*) AS total FROM clientes\nGROUP BY telefone HAVING COUNT(*) > 1;"
  },
  {
    "objetivo": "Faturamento por mês (1 a 12), ignorando linhas duplicadas",
    "colunas": "mes, faturamento",
    "referencia": "WITH itens AS (SELECT DISTINCT * FROM itens_venda),\ndatas AS (\n  SELECT id_venda, COALESCE(TRY_STRPTIME(data_venda, '%Y-%m-%d'),\n                            TRY_STRPTIME(data_venda, '%d/%m/%Y')) AS data\n  FROM vendas)\nSELECT MONTH(d.data) AS mes,\n  SUM(i.quantidade * CAST(REPLACE(i.preco_unitario, ',', '.') AS DECIMAL(10,2))) AS faturamento\nFROM itens i JOIN datas d USING (id_venda)\nGROUP BY 1 ORDER BY 1;"
  },
  {
    "objetivo": "Qual produto dá prejuízo? Lucro = soma de quantidade × (preço vendido − custo), sem duplicatas",
    "colunas": "nome, lucro",
    "referencia": "WITH itens AS (SELECT DISTINCT * FROM itens_venda)\nSELECT p.nome, SUM(i.quantidade *\n  (CAST(REPLACE(i.preco_unitario, ',', '.') AS DECIMAL(10,2))\n   - CAST(REPLACE(p.preco_custo, ',', '.') AS DECIMAL(10,2)))) AS lucro\nFROM itens i JOIN produtos p USING (id_produto)\nGROUP BY p.id_produto, p.nome HAVING lucro < 0;"
  },
  {
    "objetivo": "Quem não compra há mais de 90 dias em 31/12/2026, incluindo quem nunca comprou? Um telefone = um cliente",
    "colunas": "telefone",
    "referencia": "WITH compras AS (\n  SELECT c.telefone, MAX(COALESCE(TRY_STRPTIME(v.data_venda, '%Y-%m-%d'),\n                                  TRY_STRPTIME(v.data_venda, '%d/%m/%Y'))) AS ultima\n  FROM clientes c LEFT JOIN vendas v USING (id_cliente)\n  GROUP BY c.telefone)\nSELECT telefone FROM compras\nWHERE ultima IS NULL OR ultima < DATE '2026-12-31' - INTERVAL 90 DAY;"
  },
  ...novosDesafios,
];


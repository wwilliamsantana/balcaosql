import { novosDesafios } from "./novosDesafios";

export const dicas = [
  {
    "raciocinio": "Cada linha de vendas é uma venda. Conte as linhas.",
    "comandos": "COUNT(*) na tabela vendas",
    "esqueleto": "SELECT ___(*) AS total FROM ___;"
  },
  {
    "raciocinio": "O preço é texto. Transforme em número antes de ordenar.",
    "comandos": "REPLACE, CAST, ORDER BY DESC, LIMIT",
    "esqueleto": "SELECT nome, preco_venda FROM produtos\nORDER BY CAST(REPLACE(___, ',', '.') AS DECIMAL(10,2)) ___ LIMIT ___;"
  },
  {
    "raciocinio": "Agrupe por canal. Há canais vazios e nulos.",
    "comandos": "GROUP BY, COUNT, TRIM, NULLIF, COALESCE",
    "esqueleto": "SELECT COALESCE(NULLIF(TRIM(canal), ''), '___') AS canal, ___(*) AS total\nFROM vendas GROUP BY ___;"
  },
  {
    "raciocinio": "\"Camisa\" e \" camisa \" são a mesma categoria.",
    "comandos": "TRIM, LOWER, COUNT(DISTINCT)",
    "esqueleto": "SELECT COUNT(___ ___(___(categoria))) AS total FROM produtos;"
  },
  {
    "raciocinio": "Agrupe por telefone e fique com os grupos maiores que um.",
    "comandos": "GROUP BY, HAVING",
    "esqueleto": "SELECT telefone, COUNT(*) AS total FROM clientes\nGROUP BY ___ ___ COUNT(*) > ___;"
  },
  {
    "raciocinio": "Comece pela tabela vendas. Converta data_venda em uma data, tentando os formatos AAAA-MM-DD e DD/MM/AAAA. Liste o ID da venda, a data convertida e o mês para conferir os dois formatos. Depois, junte as vendas aos itens sem duplicatas, converta os preços e some o faturamento por mês.",
    "comandos": "WITH, DISTINCT, TRY_STRPTIME, COALESCE, JOIN, MONTH, SUM",
    "esqueleto": "WITH itens AS (SELECT ___ * FROM itens_venda)\nSELECT MONTH(COALESCE(TRY_STRPTIME(v.data_venda, '___'),\n                      TRY_STRPTIME(v.data_venda, '___'))) AS mes,\n  SUM(i.quantidade * CAST(REPLACE(i.preco_unitario, ',', '.') AS DECIMAL(10,2))) AS faturamento\nFROM itens i JOIN vendas v USING (___) GROUP BY 1;"
  },
  {
    "raciocinio": "Compare o preço vendido com o custo, não o preço de tabela.",
    "comandos": "DISTINCT, JOIN, SUM, GROUP BY, HAVING",
    "esqueleto": "WITH itens AS (SELECT DISTINCT * FROM itens_venda)\nSELECT p.nome, SUM(i.quantidade * (___ - ___)) AS lucro\nFROM itens i JOIN produtos p USING (___)\nGROUP BY p.id_produto, p.nome HAVING lucro ___ 0;"
  },
  {
    "raciocinio": "Ache a última compra de cada telefone.",
    "comandos": "LEFT JOIN, MAX, GROUP BY, INTERVAL",
    "esqueleto": "WITH compras AS (\n  SELECT c.telefone, ___(COALESCE(TRY_STRPTIME(v.data_venda, '%Y-%m-%d'),\n                                  TRY_STRPTIME(v.data_venda, '%d/%m/%Y'))) AS ultima\n  FROM clientes c ___ JOIN vendas v USING (id_cliente)\n  GROUP BY ___)\nSELECT telefone FROM compras\nWHERE ultima IS NULL OR ultima < DATE '2026-12-31' - INTERVAL ___ DAY;"
  },
  ...novosDesafios,
];



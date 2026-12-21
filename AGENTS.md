# AGENTS.md — Loja Fictícia · SQL

Site onde iniciantes praticam SQL investigando os dados bagunçados de uma loja de roupas fictícia, direto no navegador.

## Como trabalhar neste repositório

- Faça somente a etapa pedida (ver "Etapas"). Não antecipe as próximas.
- Antes de codar, diga em poucas linhas o plano. Ao terminar, liste os arquivos alterados e como testar.
- Rode lint, checagem de tipos, testes e build antes de dar a etapa como pronta.
- Não adicione dependências fora da stack sem perguntar.
- Se uma regra deste arquivo conflitar com o pedido, avise antes de seguir.

## Stack

- Next.js (App Router) e TypeScript estrito, sem `any`
- Tailwind CSS
- `@duckdb/duckdb-wasm`, carregado só no cliente
- CodeMirror 6 com linguagem SQL
- Vitest
- Deploy na Vercel. Sem backend, sem banco remoto, sem login.

## Estrutura

```text
src/
  app/                  / , /missoes , /missoes/[id]
  components/           Editor, TabelaResultado, PainelEsquema, CartaoMissao, Dicas
  lib/db/               iniciar o DuckDB, carregar CSVs, rodar consultas
  lib/corretor/         comparar resultados (com testes)
  content/missoes.ts    enunciados, dicas e consultas de referência
  hooks/useProgresso.ts
scripts/gerar-dados.ts
public/data/            produtos.csv, clientes.csv, vendas.csv, itens_venda.csv
```

## Convenções

- Interface em português do Brasil.
- Regras de negócio em `lib/`, separadas dos componentes.
- Server Components por padrão; `"use client"` só onde houver interação ou DuckDB.
- Componentes pequenos, nomes claros, sem código morto.

## Dados

Ano de 2026, gerados com semente fixa: a mesma execução produz os mesmos CSVs.

| Tabela | Colunas | Linhas | Problemas plantados |
| --- | --- | --- | --- |
| produtos | id_produto, nome, categoria, preco_custo, preco_venda | 60 | categoria com caixa e espaços diferentes; preços com vírgula |
| clientes | id_cliente, nome, telefone, cidade | 300 | mesmo telefone em cadastros repetidos; cidade vazia |
| vendas | id_venda, id_cliente, data_venda, canal | 2.000 | datas em `2026-03-15` e `15/03/2026`; canal vazio |
| itens_venda | id_item, id_venda, id_produto, quantidade, preco_unitario | ~4.500 | linhas idênticas duplicadas (inclusive o id_item) |

Tipos: ids e `quantidade` são INTEGER. **Datas, preços e textos são VARCHAR.** Declare os tipos ao carregar os CSVs; não deixe o DuckDB adivinhar.

O gerador deve garantir:
- canais `loja`, `online` e vazio
- categorias variando só em caixa e espaços, nunca em acentos
- telefone sempre preenchido
- nenhum empate que mude o resultado dos 5 produtos mais caros
- ao menos um produto vendido com prejuízo
- ao menos um cliente sem comprar há mais de 90 dias em 31/12/2026

## Missões

Níveis: Fácil (1–3), Médio (4–5), Difícil (6–8). Todas liberadas.

| # | Enunciado | Colunas esperadas |
| --- | --- | --- |
| 1 | Quantas vendas a loja registrou? | total |
| 2 | Os 5 produtos mais caros, do maior para o menor preço | nome, preco_venda |
| 3 | Quantas vendas por canal? Sem canal = "não informado" | canal, total |
| 4 | Quantas categorias existem de verdade? | total |
| 5 | Quais telefones estão em mais de um cadastro? | telefone, total |
| 6 | Faturamento por mês (1 a 12), ignorando linhas duplicadas | mes, faturamento |
| 7 | Qual produto dá prejuízo? Lucro = soma de quantidade × (preço vendido − custo), sem duplicatas | nome, lucro |
| 8 | Quem não compra há mais de 90 dias em 31/12/2026, incluindo quem nunca comprou? Um telefone = um cliente | telefone |

### Consultas de referência

```sql
-- 1
SELECT COUNT(*) AS total FROM vendas;

-- 2
SELECT nome, preco_venda FROM produtos
ORDER BY CAST(REPLACE(preco_venda, ',', '.') AS DECIMAL(10,2)) DESC LIMIT 5;

-- 3
SELECT COALESCE(NULLIF(TRIM(canal), ''), 'não informado') AS canal, COUNT(*) AS total
FROM vendas GROUP BY 1;

-- 4
SELECT COUNT(DISTINCT LOWER(TRIM(categoria))) AS total FROM produtos;

-- 5
SELECT telefone, COUNT(*) AS total FROM clientes
GROUP BY telefone HAVING COUNT(*) > 1;

-- 6
WITH itens AS (SELECT DISTINCT * FROM itens_venda),
datas AS (
  SELECT id_venda, COALESCE(TRY_STRPTIME(data_venda, '%Y-%m-%d'),
                            TRY_STRPTIME(data_venda, '%d/%m/%Y')) AS data
  FROM vendas)
SELECT MONTH(d.data) AS mes,
  SUM(i.quantidade * CAST(REPLACE(i.preco_unitario, ',', '.') AS DECIMAL(10,2))) AS faturamento
FROM itens i JOIN datas d USING (id_venda)
GROUP BY 1 ORDER BY 1;

-- 7
WITH itens AS (SELECT DISTINCT * FROM itens_venda)
SELECT p.nome, SUM(i.quantidade *
  (CAST(REPLACE(i.preco_unitario, ',', '.') AS DECIMAL(10,2))
   - CAST(REPLACE(p.preco_custo, ',', '.') AS DECIMAL(10,2)))) AS lucro
FROM itens i JOIN produtos p USING (id_produto)
GROUP BY p.id_produto, p.nome HAVING lucro < 0;

-- 8
WITH compras AS (
  SELECT c.telefone, MAX(COALESCE(TRY_STRPTIME(v.data_venda, '%Y-%m-%d'),
                                  TRY_STRPTIME(v.data_venda, '%d/%m/%Y'))) AS ultima
  FROM clientes c LEFT JOIN vendas v USING (id_cliente)
  GROUP BY c.telefone)
SELECT telefone FROM compras
WHERE ultima IS NULL OR ultima < DATE '2026-12-31' - INTERVAL 90 DAY;
```

## Dicas

Três por missão, abertas uma de cada vez. Botões, em ordem: "Preciso de um empurrão", "Qual comando usar?", "Mostrar o esqueleto". Não tiram pontos. A solução completa só aparece após o acerto, em "Ver uma solução".

| # | 1 · Raciocínio | 2 · Comandos |
| --- | --- | --- |
| 1 | Cada linha de vendas é uma venda. Conte as linhas. | COUNT(*) na tabela vendas |
| 2 | O preço é texto. Transforme em número antes de ordenar. | REPLACE, CAST, ORDER BY DESC, LIMIT |
| 3 | Agrupe por canal. Há canais vazios e nulos. | GROUP BY, COUNT, TRIM, NULLIF, COALESCE |
| 4 | "Camisa" e " camisa " são a mesma categoria. | TRIM, LOWER, COUNT(DISTINCT) |
| 5 | Agrupe por telefone e fique com os grupos maiores que um. | GROUP BY, HAVING |
| 6 | Tire duplicatas, converta datas e preços, some por mês. | WITH, DISTINCT, TRY_STRPTIME, COALESCE, JOIN, MONTH, SUM |
| 7 | Compare o preço vendido com o custo, não o preço de tabela. | DISTINCT, JOIN, SUM, GROUP BY, HAVING |
| 8 | Ache a última compra de cada telefone. | LEFT JOIN, MAX, GROUP BY, INTERVAL |

### 3 · Esqueletos

```sql
-- 1
SELECT ___(*) AS total FROM ___;
-- 2
SELECT nome, preco_venda FROM produtos
ORDER BY CAST(REPLACE(___, ',', '.') AS DECIMAL(10,2)) ___ LIMIT ___;
-- 3
SELECT COALESCE(NULLIF(TRIM(canal), ''), '___') AS canal, ___(*) AS total
FROM vendas GROUP BY ___;
-- 4
SELECT COUNT(___ ___(___(categoria))) AS total FROM produtos;
-- 5
SELECT telefone, COUNT(*) AS total FROM clientes
GROUP BY ___ ___ COUNT(*) > ___;
-- 6
WITH itens AS (SELECT ___ * FROM itens_venda)
SELECT MONTH(COALESCE(TRY_STRPTIME(v.data_venda, '___'),
                      TRY_STRPTIME(v.data_venda, '___'))) AS mes,
  SUM(i.quantidade * CAST(REPLACE(i.preco_unitario, ',', '.') AS DECIMAL(10,2))) AS faturamento
FROM itens i JOIN vendas v USING (___) GROUP BY 1;
-- 7 (as lacunas do SUM são os preços convertidos com CAST e REPLACE)
WITH itens AS (SELECT DISTINCT * FROM itens_venda)
SELECT p.nome, SUM(i.quantidade * (___ - ___)) AS lucro
FROM itens i JOIN produtos p USING (___)
GROUP BY p.id_produto, p.nome HAVING lucro ___ 0;
-- 8
WITH compras AS (
  SELECT c.telefone, ___(COALESCE(TRY_STRPTIME(v.data_venda, '%Y-%m-%d'),
                                  TRY_STRPTIME(v.data_venda, '%d/%m/%Y'))) AS ultima
  FROM clientes c ___ JOIN vendas v USING (id_cliente)
  GROUP BY ___)
SELECT telefone FROM compras
WHERE ultima IS NULL OR ultima < DATE '2026-12-31' - INTERVAL ___ DAY;
```

## Corretor

- Compara o **resultado** do aluno com o da referência, nunca o texto do SQL.
- Aceita uma única instrução, começando com SELECT ou WITH.
- Ignora nomes de colunas; exige a mesma quantidade e ordem.
- Arredonda decimais a 2 casas. Converte BigInt e DECIMAL do DuckDB-WASM corretamente antes de comparar.
- Ordem das linhas só importa na missão 2. Nas demais, ordene as duas listas, mantendo repetidas.

Mostre a primeira falha encontrada:

| Falha | Mensagem |
| --- | --- |
| Erro de execução | A consulta não rodou. Confira os nomes e a pontuação. (mostrar também o erro original) |
| Colunas | O esperado são N colunas. Veio M. |
| Linhas | O esperado são N linhas. Veio M. Revise filtros e duplicatas. |
| Ordem | Os dados estão certos, mas fora de ordem. |
| Valores | Há valores diferentes. Revise conversões e textos vazios. |

## Progresso

`localStorage`, sempre com try/catch. O site funciona mesmo se a leitura falhar.

```ts
type Progresso = {
  versao: 1;
  missoes: Record<number, {
    concluida: boolean;
    dicasAbertas: 0 | 1 | 2 | 3;
    ultimaConsulta: string;
  }>;
};
```

## Layout

| Uso | Valor |
| --- | --- |
| Fundo | #f3f5f4 |
| Cartões e cabeçalho | #ffffff, borda #d5ddda |
| Texto e blocos escuros | #14201d |
| Texto secundário | #48544f |
| Destaque e botão principal | #ffd45c |
| Sucesso | fundo #e2f2e8, borda #1d6b41 |
| Palavras-chave SQL | #9db8ff |
| Fontes | Space Grotesk 700 (títulos), Inter (texto), JetBrains Mono (código) |

Cantos de 8 px em botões e 10–12 px em cartões. Alvos de toque com 44 px ou mais.

- **Início:** cabeçalho; selo amarelo, título, texto e "Começar a investigar" (abre a primeira pendente); ao lado, bloco escuro com a pergunta do dono; três cartões com os problemas dos dados.
- **Lista:** cabeçalho com contador; faixa escura "Continue de onde parou"; três colunas por nível, com cartões (número, status, título, o que treina).
- **Missão:** à esquerda, enunciado, colunas esperadas, dicas e tabelas; à direita, editor escuro, "Executar" e "Enviar resposta", resultado (até 100 linhas) e correção. Ctrl/Cmd+Enter executa.

Estados: carregando ("Preparando os dados da loja..."), falha com "Tentar de novo", antes de executar, resultado vazio e erro de SQL. Em telas estreitas, tudo em uma coluna.

## Etapas

1. **Base:** projeto, pastas, rotas e cores. Pronto quando abre e navega.
2. **Dados:** gerador. Pronto quando produz sempre os mesmos CSVs.
3. **Banco:** DuckDB-WASM carregando os CSVs. Pronto quando um SELECT aparece na tela.
4. **Editor e telas:** editor, resultado, erros, tabelas e layout. Pronto quando dá para explorar os dados.
5. **Corretor:** com testes de ordem, decimais, colunas e repetidas.
6. **Missões:** as 8, com dicas e progresso. Pronto quando todas podem ser concluídas.
7. **Acabamento:** teclado, celular, carregamento e README. Publicar.

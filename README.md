# Balcão SQL

**Aprenda SQL investigando os dados de uma loja de roupas fictícia.**

Por onde a loja mais vende? Qual produto dá prejuízo? Quem deixou de comprar há mais de 90 dias? Responda a perguntas como essas em **18 missões gratuitas**, direto no navegador, sem cadastro ou instalação.

**[Começar a investigar →](https://balcaosql.vercel.app/)** · [Ver as 18 missões](https://balcaosql.vercel.app/missoes)

[![Página inicial do Balcão SQL com uma pergunta do dono da loja e uma prévia da consulta](docs/imagens/inicio.jpg)](https://balcaosql.vercel.app/)

## Do primeiro SELECT à análise de vendas

O projeto começou com oito problemas de uma loja fictícia. A trilha cresceu para 18 missões e ganhou exercícios intermediários de junção, deduplicação e identificação de clientes sem compras. Assim, você pratica esses conceitos antes de combiná-los em análises de faturamento e inatividade.

| Etapa | O que você pratica | Uma pergunta da loja |
| --- | --- | --- |
| Fácil | Contagem, filtros, ordenação e agrupamento | Quantas vendas foram feitas pelo canal online? |
| Médio | Normalização de texto, `HAVING`, junções e duplicatas | Quais telefones aparecem em mais de um cadastro? |
| Difícil | Datas, agregação condicional, subconsultas e funções de janela | Quais produtos lideram as vendas em cada categoria? |

![Catálogo das missões organizado por dificuldade e com indicador de progresso](docs/imagens/missoes.jpg)

## Como estudar com o Balcão SQL

1. **Comece pelo catálogo.** Se estiver aprendendo SQL, siga a ordem de **Próxima missão**. Se já conhece o básico, escolha um tema que queira praticar.
2. **Explore uma etapa por vez.** Abra o esquema das tabelas e use **Executar** para inspecionar algumas linhas. Na missão de faturamento, por exemplo, confira a conversão das datas antes de somar os valores.
3. **Use as dicas quando travar.** A primeira explica o raciocínio, a segunda sugere comandos e a terceira dá um esqueleto da consulta.
4. **Envie e compare.** O corretor aceita consultas diferentes que cheguem ao resultado esperado. Depois do acerto, abra **Ver uma solução** para comparar abordagens.

Seu navegador guarda as consultas, as dicas abertas e as missões concluídas.

![Tela de uma missão com enunciado, dica, esquema das tabelas, editor SQL e resultado de uma consulta](docs/imagens/editor.jpg)

## Por dentro do projeto

Produtos, clientes, vendas e itens de venda são gerados com semente fixa. A base inclui preços com vírgula, datas em dois formatos e linhas duplicadas para exercitar a limpeza de dados. O DuckDB-WASM executa as consultas no navegador, e o CodeMirror fornece o editor SQL. A interface usa Next.js, TypeScript e Tailwind CSS.

### Rodar localmente

Com Node.js 24 e npm:

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). No editor, **Ctrl/Cmd+Enter** executa a consulta. O comando `npm run dados` recria os CSVs em `public/data`.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Na Vercel, use o preset **Next.js** e o comando `npm run build`. O build prepara o worker e os binários WebAssembly automaticamente.

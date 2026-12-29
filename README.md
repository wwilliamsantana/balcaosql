# Balcão SQL

Pratique SQL resolvendo 18 missões com dados de uma loja fictícia. O DuckDB carrega os CSVs e roda as consultas no navegador. O progresso fica no armazenamento local do navegador.

## Rodar localmente

Com Node.js 24 LTS e npm, instale as dependências e inicie o servidor:

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Escolha uma missão, execute a consulta com **Ctrl/Cmd+Enter** ou **Executar** e selecione **Enviar resposta** para validar. Use **Tab** para navegar entre os controles.

## Dados e verificações

`npm run dados` recria os quatro CSVs em `public/data` com a mesma semente. Os comandos de desenvolvimento e build copiam o worker e os binários WebAssembly para `public/duckdb`.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

## Publicar na Vercel

Importe o repositório em **Add New Project**, selecione o preset **Next.js** e use `npm run build` como comando de build. O projeto não precisa de variáveis de ambiente.

Após o deploy, abra uma missão e execute uma consulta para confirmar o carregamento do DuckDB e dos CSVs.


## Percurso de aprendizagem

- **Fácil:** contagem, filtros, ordenação, agrupamento e tratamento de valores ausentes.
- **Médio:** normalização, grupos filtrados com HAVING, primeira junção e deduplicação em CTE.
- **Difícil:** métricas com datas e preços, junções externas, agregações condicionais, subconsultas e funções de janela.

O catálogo apresenta os pré-requisitos antes dos desafios que os combinam. A numeração segue os IDs originais para preservar links e progresso salvo.

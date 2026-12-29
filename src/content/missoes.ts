import { novosDesafios } from "./novosDesafios";

const originais = [
  { id:1, nivel:"Fácil", titulo:"Quantas vendas a loja registrou?", tema:"COUNT" },
  { id:2, nivel:"Fácil", titulo:"Os 5 produtos mais caros", tema:"Conversão de texto, ORDER BY" },
  { id:3, nivel:"Fácil", titulo:"Por onde a loja mais vende?", tema:"GROUP BY, nulos" },
  { id:4, nivel:"Médio", titulo:"Quantas categorias existem de verdade?", tema:"TRIM, LOWER, DISTINCT" },
  { id:5, nivel:"Médio", titulo:"Cadastros com o mesmo telefone", tema:"HAVING" },
  { id:6, nivel:"Difícil", titulo:"Faturamento por mês", tema:"CTE, datas, JOIN" },
  { id:7, nivel:"Difícil", titulo:"Qual produto dá prejuízo?", tema:"Agregação com custo" },
  { id:8, nivel:"Difícil", titulo:"Clientes sumidos há mais de 90 dias", tema:"LEFT JOIN, datas" },
];
const ordem = [1,9,2,3,4,5,10,11,6,7,12,8,13,14,15,16,17,18];
const catalogo = [...originais, ...novosDesafios.map(({ id, nivel, titulo, tema }) => ({ id, nivel, titulo, tema }))];
export const missoes = ordem.map(id => catalogo.find(missao => missao.id === id)!);

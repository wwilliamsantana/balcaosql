import { expect, test } from "vitest";
import { comparar, type Celula } from "./comparar";

const dados = (linhas: Celula[][], colunas = ["resultado"]) => ({ linhas, colunas });

test("ignora aliases e compara BigInt e decimais com precisão", () => {
  expect(comparar(dados([[9007199254740993n], [{ decimal: "-1.235" }]], ["alias"]),
    dados([[{ decimal: "9007199254740993.00" }], [-1.24]]), false)).toBeNull();
});

test("prioriza colunas e quantidade de linhas", () => {
  expect(comparar(dados([], []), dados([[1]]), false)).toMatch(/colunas/);
  expect(comparar(dados([]), dados([[1]]), false)).toMatch(/Revise filtros/);
});

test("preserva duplicatas e diferencia nulo de texto", () => {
  expect(comparar(dados([[1], [2], [2]]), dados([[1], [1], [2]]), false)).toMatch(/valores/);
  expect(comparar(dados([[null]]), dados([["NULL"]]), false)).toMatch(/valores/);
});

test("só exige a ordem das linhas quando solicitado e preserva a ordem das colunas", () => {
  expect(comparar(dados([[2], [1]]), dados([[1], [2]]), true)).toMatch(/fora de ordem/);
  expect(comparar(dados([[2], [1]]), dados([[1], [2]]), false)).toBeNull();
  expect(comparar(dados([[2, 1]], ["a", "b"]), dados([[1, 2]], ["x", "y"]), false)).toMatch(/valores/);
});

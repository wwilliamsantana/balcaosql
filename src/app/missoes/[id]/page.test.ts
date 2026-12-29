import { expect, test } from "vitest";
import { generateStaticParams } from "./page";

test("expõe uma rota para cada uma das dezoito missões", () => {
  expect(generateStaticParams().map(({ id }) => Number(id)).sort((a, b) => a - b)).toEqual(Array.from({ length: 18 }, (_, i) => ({ id: i + 1 })));
});


import { expect, test } from "vitest";
import { generateStaticParams } from "./page";

test("expõe uma rota para cada uma das oito missões", () => {
  expect(generateStaticParams()).toEqual(Array.from({ length: 8 }, (_, i) => ({ id: String(i + 1) })));
});

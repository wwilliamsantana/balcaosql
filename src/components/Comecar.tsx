"use client";

import Link from "next/link";
import { missoes } from "../content/missoes";
import { useProgresso } from "../hooks/useProgresso";

export function Comecar() {
  const progresso = useProgresso();
  const proxima = missoes.find(m => !progresso[m.id]?.concluida);
  return <Link className="cta" href={proxima ? `/missoes/${proxima.id}` : "/missoes"}>
    {proxima ? "Começar a investigar" : "Rever missões"}
  </Link>;
}

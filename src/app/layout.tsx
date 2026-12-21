import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "Balcão SQL", description: "Pratique SQL investigando os dados de uma loja fictícia." };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}

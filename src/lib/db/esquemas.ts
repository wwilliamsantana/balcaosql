export const esquemas = {
  produtos: "id_produto INTEGER, nome VARCHAR, categoria VARCHAR, preco_custo VARCHAR, preco_venda VARCHAR",
  clientes: "id_cliente INTEGER, nome VARCHAR, telefone VARCHAR, cidade VARCHAR",
  vendas: "id_venda INTEGER, id_cliente INTEGER, data_venda VARCHAR, canal VARCHAR",
  itens_venda: "id_item INTEGER, id_venda INTEGER, id_produto INTEGER, quantidade INTEGER, preco_unitario VARCHAR",
};

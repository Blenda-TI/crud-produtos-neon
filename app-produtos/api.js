const BASE_URL = 'http://192.168.29.86:3000';

export async function listarProdutos() {
  const r = await fetch(`${BASE_URL}/produtos`);
  return r.json();
}

export async function criarProduto(nome, preco) {
  const r = await fetch(`${BASE_URL}/produtos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, preco }),
  });
  return r.json();
}

export async function apagarProduto(id) {
  const r = await fetch(`${BASE_URL}/produtos/${id}`, {
    method: 'DELETE',
  });
  return r.json();
}
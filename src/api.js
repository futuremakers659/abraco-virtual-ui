export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3333').replace(/\/$/, '');

export function usuarioAnonimoId() {
  let id = localStorage.getItem('usuarioAnonimoId');
  if (!id) {
    id = 'anon-' + crypto.randomUUID();
    localStorage.setItem('usuarioAnonimoId', id);
  }
  return id;
}

export async function api(caminho, opcoes = {}) {
  const res = await fetch(API_URL + caminho, {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes,
    body: opcoes.body ? JSON.stringify(opcoes.body) : undefined,
  });
  if (res.status === 204) return null;
  const dados = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(dados.error || 'Falha ao conectar com a API');
  return dados;
}

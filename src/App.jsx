import { useEffect, useState } from 'react';
import { api, usuarioAnonimoId } from './api';

const abas = [
  ['emergencia', 'Emergência'],
  ['grupos', 'Grupos de apoio'],
  ['humor', 'Diário de humor'],
  ['contatos', 'Contatos de confiança'],
];

const s = {
  card: { background: '#fff', borderRadius: 10, padding: 16, margin: '10px 0', textAlign: 'left', boxShadow: '0 1px 4px rgba(0,0,0,.08)' },
  input: { width: '100%', padding: 10, margin: '6px 0', borderRadius: 6, border: '1px solid #ccc', boxSizing: 'border-box', fontSize: '1rem' },
  btn: { padding: '10px 16px', border: 'none', borderRadius: 6, background: '#3498db', color: '#fff', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' },
  del: { padding: '6px 10px', border: '1px solid #e74c3c', borderRadius: 6, background: '#fff', color: '#e74c3c', cursor: 'pointer', float: 'right' },
};

function useCarregar(caminho) {
  const [dados, setDados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const recarregar = () => {
    setCarregando(true);
    api(caminho)
      .then((d) => { setDados(d); setErro(null); })
      .catch(() => setErro('Não foi possível conectar com a API. Ela pode estar iniciando (até 1 minuto no Render); tente novamente.'))
      .finally(() => setCarregando(false));
  };
  useEffect(recarregar, [caminho]);
  return { dados, carregando, erro, recarregar };
}

function Estado({ carregando, erro, vazio }) {
  if (carregando) return <p style={{ color: '#7f8c8d' }}>Carregando...</p>;
  if (erro) return <p style={{ color: '#e74c3c' }}>{erro}</p>;
  if (vazio) return <p style={{ color: '#7f8c8d' }}>Nenhum registro ainda.</p>;
  return null;
}

function Emergencia() {
  const { dados, carregando, erro } = useCarregar('/api/emergencia');
  const cores = ['#3498db', '#2ecc71', '#e74c3c', '#e67e22'];
  return (
    <div>
      <Estado carregando={carregando} erro={erro} />
      {!carregando && !erro && dados.map((item, i) => (
        <div key={i} style={{ ...s.card, borderLeft: `6px solid ${cores[i % 4]}` }}>
          <strong>{item.nome}</strong>
          <p style={{ margin: '6px 0' }}>{item.tipo} · {item.horario}</p>
          <a href={`tel:${item.telefone}`} style={{ marginRight: 16 }}>📞 {item.telefone}</a>
          {item.site && <a href={item.site} target="_blank" rel="noreferrer">🌐 Site</a>}
        </div>
      ))}
    </div>
  );
}

function Grupos() {
  const [tipo, setTipo] = useState('TODOS');
  const { dados, carregando, erro, recarregar } = useCarregar(`/api/grupos-apoio?tipo=${tipo}`);
  const [form, setForm] = useState({ nome: '', tipo: 'AA', descricao: '', siteUrl: '', telefone: '' });
  const [msg, setMsg] = useState('');
  async function enviar(e) {
    e.preventDefault();
    try {
      await api('/api/grupos-apoio', { method: 'POST', body: form });
      setForm({ nome: '', tipo: 'AA', descricao: '', siteUrl: '', telefone: '' });
      setMsg('Grupo cadastrado!');
      recarregar();
    } catch (err) { setMsg(err.message); }
  }
  return (
    <div>
      <select style={s.input} value={tipo} onChange={(e) => setTipo(e.target.value)} aria-label="Filtrar por tipo">
        {['TODOS', 'AA', 'NA', 'CVV', 'OUTRO'].map((t) => <option key={t}>{t}</option>)}
      </select>
      <Estado carregando={carregando} erro={erro} vazio={!dados.length} />
      {!carregando && !erro && dados.map((g) => (
        <div key={g.id} style={s.card}>
          <strong>{g.nome}</strong> <small>({g.tipo})</small>
          <p style={{ margin: '6px 0' }}>{g.descricao}</p>
          {g.telefone && <a href={`tel:${g.telefone}`} style={{ marginRight: 16 }}>📞 {g.telefone}</a>}
          {g.siteUrl && <a href={g.siteUrl} target="_blank" rel="noreferrer">🌐 Site</a>}
        </div>
      ))}
      <form onSubmit={enviar} style={s.card}>
        <h3>Cadastrar grupo</h3>
        <input style={s.input} required placeholder="Nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        <select style={s.input} value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })}>
          {['AA', 'NA', 'CVV', 'OUTRO'].map((t) => <option key={t}>{t}</option>)}
        </select>
        <textarea style={s.input} required placeholder="Descrição" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
        <input style={s.input} placeholder="Site (opcional)" value={form.siteUrl} onChange={(e) => setForm({ ...form, siteUrl: e.target.value })} />
        <input style={s.input} placeholder="Telefone (opcional)" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
        <button style={s.btn}>Cadastrar</button> <span>{msg}</span>
      </form>
    </div>
  );
}

const humores = { otimo: '😄 Ótimo', bem: '🙂 Bem', neutro: '😐 Neutro', ansioso: '😟 Ansioso', triste: '😢 Triste', recuperacao: '🌱 Em recuperação' };

function Humor() {
  const uid = usuarioAnonimoId();
  const { dados, carregando, erro, recarregar } = useCarregar(`/api/humor?usuarioAnonimoId=${uid}`);
  const [form, setForm] = useState({ humor: 'bem', comentario: '', nivelEnergia: 3 });
  const [msg, setMsg] = useState('');
  async function enviar(e) {
    e.preventDefault();
    try {
      await api('/api/humor', { method: 'POST', body: { ...form, usuarioAnonimoId: uid } });
      setForm({ humor: 'bem', comentario: '', nivelEnergia: 3 });
      setMsg('Registro salvo!');
      recarregar();
    } catch (err) { setMsg(err.message); }
  }
  async function excluir(id) { await api(`/api/humor/${id}`, { method: 'DELETE' }); recarregar(); }
  return (
    <div>
      <form onSubmit={enviar} style={s.card}>
        <h3>Como você está hoje?</h3>
        <select style={s.input} value={form.humor} onChange={(e) => setForm({ ...form, humor: e.target.value })}>
          {Object.entries(humores).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <label>Nível de energia: {form.nivelEnergia}
          <input type="range" min="1" max="5" style={s.input} value={form.nivelEnergia} onChange={(e) => setForm({ ...form, nivelEnergia: Number(e.target.value) })} />
        </label>
        <textarea style={s.input} placeholder="Comentário (opcional)" value={form.comentario} onChange={(e) => setForm({ ...form, comentario: e.target.value })} />
        <button style={s.btn}>Registrar</button> <span>{msg}</span>
        <p style={{ fontSize: '.85rem', color: '#7f8c8d' }}>Seus registros são anônimos e ficam ligados só a este navegador.</p>
      </form>
      <Estado carregando={carregando} erro={erro} vazio={!dados.length} />
      {!carregando && !erro && dados.map((r) => (
        <div key={r.id} style={s.card}>
          <button style={s.del} onClick={() => excluir(r.id)}>Excluir</button>
          <strong>{humores[r.humor] || r.humor}</strong> · energia {r.nivelEnergia}/5
          <p style={{ margin: '6px 0' }}>{r.comentario}</p>
          <small>{new Date(r.dataRegistro).toLocaleString('pt-BR')}</small>
        </div>
      ))}
    </div>
  );
}

function Contatos() {
  const uid = usuarioAnonimoId();
  const { dados, carregando, erro, recarregar } = useCarregar(`/api/contatos-confianca?usuarioAnonimoId=${uid}`);
  const [form, setForm] = useState({ nome: '', telefone: '', parentesco: '' });
  const [msg, setMsg] = useState('');
  async function enviar(e) {
    e.preventDefault();
    try {
      await api('/api/contatos-confianca', { method: 'POST', body: { ...form, usuarioAnonimoId: uid } });
      setForm({ nome: '', telefone: '', parentesco: '' });
      setMsg('Contato salvo!');
      recarregar();
    } catch (err) { setMsg(err.message); }
  }
  async function excluir(id) { await api(`/api/contatos-confianca/${id}`, { method: 'DELETE' }); recarregar(); }
  return (
    <div>
      <form onSubmit={enviar} style={s.card}>
        <h3>Adicionar contato de confiança</h3>
        <input style={s.input} required placeholder="Nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        <input style={s.input} required placeholder="Telefone" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
        <input style={s.input} placeholder="Parentesco (opcional)" value={form.parentesco} onChange={(e) => setForm({ ...form, parentesco: e.target.value })} />
        <button style={s.btn}>Salvar</button> <span>{msg}</span>
      </form>
      <Estado carregando={carregando} erro={erro} vazio={!dados.length} />
      {!carregando && !erro && dados.map((c) => (
        <div key={c.id} style={s.card}>
          <button style={s.del} onClick={() => excluir(c.id)}>Excluir</button>
          <strong>{c.nome}</strong> {c.parentesco && <small>({c.parentesco})</small>}
          <p style={{ margin: '6px 0' }}><a href={`tel:${c.telefone}`}>📞 {c.telefone}</a></p>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [aba, setAba] = useState('emergencia');
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', textAlign: 'center', padding: '32px 16px', maxWidth: 680, margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.3rem', color: '#2c3e50', marginBottom: 8 }}>🤗 Abraço Virtual</h1>
      <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: 20 }}>Encontre apoio emocional e tratamento para dependência química</p>
      <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
        {abas.map(([id, nome]) => (
          <button key={id} onClick={() => setAba(id)} style={{ ...s.btn, background: aba === id ? '#2c3e50' : '#bdc3c7', color: aba === id ? '#fff' : '#2c3e50' }}>{nome}</button>
        ))}
      </nav>
      {aba === 'emergencia' && <Emergencia />}
      {aba === 'grupos' && <Grupos />}
      {aba === 'humor' && <Humor />}
      {aba === 'contatos' && <Contatos />}
      <p style={{ marginTop: 32, color: '#e74c3c', fontWeight: 'bold' }}>Em risco imediato? Ligue 188 (CVV) ou 192 (SAMU).</p>
    </div>
  );
}

export default App;

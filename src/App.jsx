import { useEffect, useState } from 'react';
import { api, usuarioAnonimoId } from './api';
import './App.css';

const abas = [
  ['emergencia', 'Emergência'],
  ['grupos', 'Grupos de apoio'],
  ['humor', 'Diário de humor'],
  ['contatos', 'Contatos de confiança'],
];

const IconeTelefone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IconeGlobo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const IconeLixeira = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
  </svg>
);

function useCarregar(caminho) {
  const [dados, setDados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = () => {
    setCarregando(true);
    api(caminho)
      .then((d) => {
        setDados(d);
        setErro(null);
      })
      .catch(() =>
        setErro(
          'Não foi possível conectar com a API. Ela pode estar iniciando (até 1 minuto no Render); tente novamente.'
        )
      )
      .finally(() => setCarregando(false));
  };

  useEffect(recarregar, [caminho]);
  return { dados, carregando, erro, recarregar };
}

function Estado({ carregando, erro, vazio }) {
  if (carregando) return <div className="state-box">Carregando informações...</div>;
  if (erro) return <div className="state-box error">{erro}</div>;
  if (vazio) return <div className="state-box">Nenhum registro encontrado ainda.</div>;
  return null;
}

function Emergencia() {
  const { dados, carregando, erro } = useCarregar('/api/emergencia');
  const cores = ['#0284c7', '#16a34a', '#dc2626', '#d97706'];

  return (
    <section>
      <div className="section-header">
        <h2 className="section-title">Canais de Apoio e Emergência 24h</h2>
        <span className="badge-pill">Atendimento gratuito e sigiloso</span>
      </div>
      <Estado carregando={carregando} erro={erro} />
      {!carregando && !erro && (
        <div className="cards-grid">
          {dados.map((item, i) => (
            <article
              key={i}
              className="card emergency-card"
              style={{ '--card-accent': cores[i % cores.length] }}
            >
              <div>
                <div className="emergency-top">
                  <h3 className="card-title">{item.nome}</h3>
                  <span className="badge-pill">{item.horario}</span>
                </div>
                <p className="card-meta">{item.tipo}</p>
              </div>
              <div className="card-actions">
                <a href={`tel:${item.telefone}`} className="action-link phone">
                  <IconeTelefone /> Ligar {item.telefone}
                </a>
                {item.site && (
                  <a
                    href={item.site}
                    target="_blank"
                    rel="noreferrer"
                    className="action-link web"
                  >
                    <IconeGlobo /> Acessar site
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function Grupos() {
  const [tipo, setTipo] = useState('TODOS');
  const { dados, carregando, erro, recarregar } = useCarregar(`/api/grupos-apoio?tipo=${tipo}`);
  const [form, setForm] = useState({
    nome: '',
    tipo: 'AA',
    descricao: '',
    siteUrl: '',
    telefone: '',
  });
  const [msg, setMsg] = useState('');

  async function enviar(e) {
    e.preventDefault();
    try {
      await api('/api/grupos-apoio', { method: 'POST', body: form });
      setForm({ nome: '', tipo: 'AA', descricao: '', siteUrl: '', telefone: '' });
      setMsg('Grupo cadastrado com sucesso!');
      recarregar();
    } catch (err) {
      setMsg(err.message);
    }
  }

  return (
    <section className="split-layout">
      <form onSubmit={enviar} className="form-card">
        <h3>Cadastrar novo grupo</h3>
        <div className="field-group">
          <label className="field-label">Nome do grupo</label>
          <input
            className="input-control"
            required
            placeholder="Ex.: Grupo Renascer"
            value={form.nome}
            onChange={(e) => setForm({ ...form, nome: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label className="field-label">Categoria</label>
          <select
            className="input-control"
            value={form.tipo}
            onChange={(e) => setForm({ ...form, tipo: e.target.value })}
          >
            {['AA', 'NA', 'CVV', 'OUTRO'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field-group">
          <label className="field-label">Descrição e horários</label>
          <textarea
            className="input-control"
            required
            placeholder="Informe dias de reunião, endereço ou formato online..."
            value={form.descricao}
            onChange={(e) => setForm({ ...form, descricao: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label className="field-label">Site (opcional)</label>
          <input
            className="input-control"
            placeholder="https://..."
            value={form.siteUrl}
            onChange={(e) => setForm({ ...form, siteUrl: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label className="field-label">Telefone (opcional)</label>
          <input
            className="input-control"
            placeholder="(86) 99999-9999"
            value={form.telefone}
            onChange={(e) => setForm({ ...form, telefone: e.target.value })}
          />
        </div>
        <button className="btn-primary">Cadastrar grupo</button>
        {msg && <span className="feedback-msg">{msg}</span>}
      </form>

      <div>
        <div className="filter-bar">
          <span className="field-label" style={{ marginBottom: 0 }}>
            Filtrar por categoria:
          </span>
          <select
            className="input-control"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            aria-label="Filtrar por tipo"
          >
            {['TODOS', 'AA', 'NA', 'CVV', 'OUTRO'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <Estado carregando={carregando} erro={erro} vazio={!dados.length} />
        {!carregando && !erro && (
          <div className="list-stack">
            {dados.map((g) => (
              <article key={g.id} className="card">
                <div className="item-header">
                  <h3 className="card-title">{g.nome}</h3>
                  <span className="badge-pill">{g.tipo}</span>
                </div>
                <p className="card-meta">{g.descricao}</p>
                <div className="card-actions">
                  {g.telefone && (
                    <a href={`tel:${g.telefone}`} className="action-link phone">
                      <IconeTelefone /> {g.telefone}
                    </a>
                  )}
                  {g.siteUrl && (
                    <a
                      href={g.siteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="action-link web"
                    >
                      <IconeGlobo /> Visitar site
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const humores = {
  otimo: '😄 Ótimo',
  bem: '🙂 Bem',
  neutro: '😐 Neutro',
  ansioso: '😟 Ansioso',
  triste: '😢 Triste',
  recuperacao: '🌱 Em recuperação',
};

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
      setMsg('Registro salvo no seu diário!');
      recarregar();
    } catch (err) {
      setMsg(err.message);
    }
  }

  async function excluir(id) {
    await api(`/api/humor/${id}`, { method: 'DELETE' });
    recarregar();
  }

  return (
    <section className="split-layout">
      <form onSubmit={enviar} className="form-card">
        <h3>Como você está hoje?</h3>
        <div className="field-group">
          <label className="field-label">Estado emocional</label>
          <select
            className="input-control"
            value={form.humor}
            onChange={(e) => setForm({ ...form, humor: e.target.value })}
          >
            {Object.entries(humores).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <div className="field-group">
          <label className="field-label">
            Nível de energia: <strong>{form.nivelEnergia} / 5</strong>
          </label>
          <input
            type="range"
            min="1"
            max="5"
            className="input-control"
            value={form.nivelEnergia}
            onChange={(e) => setForm({ ...form, nivelEnergia: Number(e.target.value) })}
          />
        </div>
        <div className="field-group">
          <label className="field-label">Anotação pessoal (opcional)</label>
          <textarea
            className="input-control"
            placeholder="Escreva sobre seu dia, gatilhos ou conquistas..."
            value={form.comentario}
            onChange={(e) => setForm({ ...form, comentario: e.target.value })}
          />
        </div>
        <button className="btn-primary">Salvar registro</button>
        {msg && <span className="feedback-msg">{msg}</span>}
        <p className="privacy-note">
          🔒 Privacidade: seus registros são anônimos e vinculados exclusivamente a este navegador.
        </p>
      </form>

      <div>
        <Estado carregando={carregando} erro={erro} vazio={!dados.length} />
        {!carregando && !erro && (
          <div className="list-stack">
            {dados.map((r) => (
              <article key={r.id} className="card">
                <div className="item-header">
                  <div>
                    <strong className="card-title">{humores[r.humor] || r.humor}</strong>
                    <span className="badge-pill" style={{ marginLeft: 8 }}>
                      Energia {r.nivelEnergia}/5
                    </span>
                  </div>
                  <button className="btn-delete" onClick={() => excluir(r.id)}>
                    <IconeLixeira /> Excluir
                  </button>
                </div>
                {r.comentario && <p className="card-meta">{r.comentario}</p>}
                <span className="item-date">
                  Registrado em {new Date(r.dataRegistro).toLocaleString('pt-BR')}
                </span>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Contatos() {
  const uid = usuarioAnonimoId();
  const { dados, carregando, erro, recarregar } = useCarregar(
    `/api/contatos-confianca?usuarioAnonimoId=${uid}`
  );
  const [form, setForm] = useState({ nome: '', telefone: '', parentesco: '' });
  const [msg, setMsg] = useState('');

  async function enviar(e) {
    e.preventDefault();
    try {
      await api('/api/contatos-confianca', {
        method: 'POST',
        body: { ...form, usuarioAnonimoId: uid },
      });
      setForm({ nome: '', telefone: '', parentesco: '' });
      setMsg('Contato de confiança salvo!');
      recarregar();
    } catch (err) {
      setMsg(err.message);
    }
  }

  async function excluir(id) {
    await api(`/api/contatos-confianca/${id}`, { method: 'DELETE' });
    recarregar();
  }

  return (
    <section className="split-layout">
      <form onSubmit={enviar} className="form-card">
        <h3>Adicionar contato de confiança</h3>
        <div className="field-group">
          <label className="field-label">Nome</label>
          <input
            className="input-control"
            required
            placeholder="Ex.: Maria Silva"
            value={form.nome}
            onChange={(e) => setForm({ ...form, nome: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label className="field-label">Telefone</label>
          <input
            className="input-control"
            required
            placeholder="(86) 99999-9999"
            value={form.telefone}
            onChange={(e) => setForm({ ...form, telefone: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label className="field-label">Vínculo / Parentesco (opcional)</label>
          <input
            className="input-control"
            placeholder="Ex.: Mãe, Padrinho, Terapeuta"
            value={form.parentesco}
            onChange={(e) => setForm({ ...form, parentesco: e.target.value })}
          />
        </div>
        <button className="btn-primary">Salvar contato</button>
        {msg && <span className="feedback-msg">{msg}</span>}
      </form>

      <div>
        <Estado carregando={carregando} erro={erro} vazio={!dados.length} />
        {!carregando && !erro && (
          <div className="list-stack">
            {dados.map((c) => (
              <article key={c.id} className="card">
                <div className="item-header">
                  <div>
                    <strong className="card-title">{c.nome}</strong>
                    {c.parentesco && (
                      <span className="badge-pill" style={{ marginLeft: 8 }}>
                        {c.parentesco}
                      </span>
                    )}
                  </div>
                  <button className="btn-delete" onClick={() => excluir(c.id)}>
                    <IconeLixeira /> Excluir
                  </button>
                </div>
                <div className="card-actions" style={{ marginTop: 10 }}>
                  <a href={`tel:${c.telefone}`} className="action-link phone">
                    <IconeTelefone /> Ligar para {c.telefone}
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function App() {
  const [aba, setAba] = useState('emergencia');

  return (
    <div className="app-wrapper">
      <header className="hero-header">
        <span className="brand-badge">Apoio Emocional • Recuperação • Acolhimento</span>
        <h1 className="hero-title">🤗 Abraço Virtual</h1>
        <p className="hero-subtitle">
          Encontre apoio emocional, grupos de ajuda mútua e acompanhamento seguro para dependência
          química
        </p>

        <nav className="tabs-nav" aria-label="Navegação principal">
          {abas.map(([id, nome]) => (
            <button
              key={id}
              onClick={() => setAba(id)}
              className={`tab-btn ${aba === id ? 'active' : ''}`}
            >
              {nome}
            </button>
          ))}
        </nav>
      </header>

      <main className="main-content">
        {aba === 'emergencia' && <Emergencia />}
        {aba === 'grupos' && <Grupos />}
        {aba === 'humor' && <Humor />}
        {aba === 'contatos' && <Contatos />}
      </main>

      <footer className="emergency-footer">
        <span>
          <strong>Em risco imediato?</strong> Você não está sozinho. Busque ajuda agora:
        </span>
        <a href="tel:188">
          <IconeTelefone /> 188 (CVV)
        </a>
        <a href="tel:192">
          <IconeTelefone /> 192 (SAMU)
        </a>
      </footer>
    </div>
  );
}

export default App;

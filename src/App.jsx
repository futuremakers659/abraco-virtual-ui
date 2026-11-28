import { useEffect, useState } from 'react';

function App() {
  const [emergencias, setEmergencias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3333/api/emergencia')
      .then((res) => {
        if (!res.ok) throw new Error('Falha ao conectar com a API');
        return res.json();
      })
      .then((data) => {
        setEmergencias(data);
        setCarregando(false);
      })
      .catch((err) => {
        console.error(err);
        setErro('Não foi possível carregar os canais da API. Verifique se o backend está ligado.');
        setCarregando(false);
      });
  }, []);

  function abrirCanal(item) {
    if (item.site) {
      window.open(item.site, '_blank');
    } else if (item.telefone) {
      window.open(`tel:${item.telefone}`);
    }
  }

  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
        padding: '40px 20px',
        maxWidth: '600px',
        margin: '0 auto',
      }}
    >
      <h1 style={{ fontSize: '2.5rem', color: '#2c3e50', marginBottom: '20px' }}>
        🤗 Abraço Virtual
      </h1>

      <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '30px' }}>
        Encontre apoio emocional e tratamento para dependência química
      </p>

      <div>
        <h2 style={{ fontSize: '1.5rem', color: '#34495e', marginBottom: '20px' }}>
          Canais de Apoio e Emergência
        </h2>

        {carregando && <p style={{ color: '#7f8c8d' }}>Carregando canais de apoio...</p>}

        {erro && <p style={{ color: '#e74c3c' }}>{erro}</p>}

        {!carregando &&
          !erro &&
          emergencias.map((item, index) => {
            const cores = ['#3498db', '#2ecc71', '#e74c3c', '#e67e22'];
            const cor = cores[index % cores.length];

            return (
              <button
                key={index}
                onClick={() => abrirCanal(item)}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '15px',
                  margin: '12px 0',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  backgroundColor: cor,
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                }}
              >
                {item.nome} {item.telefone ? `(${item.telefone})` : ''}
              </button>
            );
          })}
      </div>
    </div>
  );
}

export default App;

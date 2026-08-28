function App() {
  // Função que abre links em nova aba
  function abrirLink(url) {
    window.open(url, '_blank');
  }

  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      textAlign: 'center', 
      padding: '40px 20px',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      {/* Título */}
      <h1 style={{ 
        fontSize: '2.5rem', 
        color: '#2c3e50', 
        marginBottom: '20px' 
      }}>
        🤗 Abraço Virtual
      </h1>
      
      {/* Subtítulo */}
      <p style={{ 
        fontSize: '1.2rem', 
        color: '#555', 
        marginBottom: '30px' 
      }}>
        Encontre apoio emocional e tratamento para dependência química
      </p>

      {/* Seção de botões */}
      <div>
        <h2 style={{ fontSize: '1.5rem', color: '#34495e', marginBottom: '20px' }}>
          Grupos de Apoio
        </h2>
        
        {/* Botão AA */}
        <button
          onClick={() => abrirLink('https://www.aa.org.br/')}
          style={{
            display: 'block',
            width: '100%',
            padding: '15px',
            margin: '10px 0',
            fontSize: '1.2rem',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Alcoólicos Anônimos (AA)
        </button>

        {/* Botão NA */}
        <button
          onClick={() => abrirLink('https://www.na.org.br/')}
          style={{
            display: 'block',
            width: '100%',
            padding: '15px',
            margin: '10px 0',
            fontSize: '1.2rem',
            backgroundColor: '#2ecc71',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Narcóticos Anônimos (NA)
        </button>

        {/* Botão CVV */}
        <button
          onClick={() => abrirLink('https://www.cvv.org.br/')}
          style={{
            display: 'block',
            width: '100%',
            padding: '15px',
            margin: '10px 0',
            fontSize: '1.2rem',
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Centro de Valorização da Vida (CVV)
        </button>
      </div>
    </div>
  );
}

export default App;
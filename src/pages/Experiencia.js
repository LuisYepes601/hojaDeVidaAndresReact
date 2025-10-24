import React, { useState, useEffect } from 'react';

const Admin = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_BASE = 'https://hojadevidaapi.onrender.com/api/experiencias';
  const USER_ID = "68f69164c434421622bbbafc";

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/usuario/${USER_ID}`);
      if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
      const data = await response.json();
      setExperiences(data);
    } catch (err) {
      setError('No se pudieron cargar las experiencias. ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // ESTILOS INTEGRADOS
  const styles = {
    main: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      maxWidth: '900px',
      margin: '0 auto',
      padding: '2rem',
      backgroundColor: '#f8f9fa',
      color: '#333'
    },
    h1: {
      textAlign: 'center',
      marginBottom: '2rem',
      color: '#2c3e50'
    },
    error: {
      color: '#e74c3c',
      textAlign: 'center',
      marginBottom: '1rem'
    },
    container: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '1.5rem'
    },
    card: {
      backgroundColor: '#fff',
      padding: '1.5rem',
      borderRadius: '10px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease'
    },
    cardHover: {
      transform: 'translateY(-5px)',
      boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
    },
    title: {
      marginTop: 0,
      marginBottom: '0.5rem',
      color: '#34495e'
    },
    p: {
      margin: '0.3rem 0',
      fontSize: '0.95rem',
      lineHeight: 1.4
    },
    strong: {
      color: '#2c3e50'
    }
  };

  return (
    <main style={styles.main}>
      <h1 style={styles.h1}>Experiencias Profesionales</h1>
      {error && <p style={styles.error}>{error}</p>}
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <div style={styles.container}>
          {experiences.length === 0 ? (
            <p>No hay experiencias registradas.</p>
          ) : (
            experiences.map(exp => (
              <div
                key={exp._id || exp.id}
                style={styles.card}
                onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <h3 style={styles.title}>{exp.titulo}</h3>
                <p style={styles.p}><strong style={styles.strong}>Empresa:</strong> {exp.empresa}</p>
                <p style={styles.p}><strong style={styles.strong}>Período:</strong> {exp.periodo}</p>
                <p style={styles.p}><strong style={styles.strong}>Ubicación:</strong> {exp.ubicacion}</p>
                <p style={styles.p}><strong style={styles.strong}>Descripción:</strong> {exp.descripcion}</p>
                <p style={styles.p}><strong style={styles.strong}>Logros:</strong> {exp.logros}</p>
                <p style={styles.p}><strong style={styles.strong}>Tecnologías:</strong> {exp.tecnologias}</p>
              </div>
            ))
          )}
        </div>
      )}
    </main>
  );
};

export default Admin;

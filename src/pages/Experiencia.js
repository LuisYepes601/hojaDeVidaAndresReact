import React, { useEffect, useState } from 'react';
import { getExperiencias } from '../services/api';

const Experiencia = () => {
  const [experiencias, setExperiencias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadExperiencias = async () => {
      try {
        const data = await getExperiencias();
        setExperiencias(data);
        setError(null);
      } catch (err) {
        setError('Error al cargar experiencias. Mostrando datos por defecto.');
        console.error(err);
        // Fallback a datos predeterminados si la API falla
        setExperiencias([
          {
            id: 1,
            titulo: 'Proyectos Universitarios',
            empresa: 'Universidad de Cartagena',
            periodo: '2023 - Presente',
            ubicacion: '',
            descripcion: 'Desarrollo de aplicaciones web como parte de la formación académica en Ingeniería de Software. Implementación de soluciones completas con enfoque en usabilidad y rendimiento.',
            logros: 'Desarrollo de aplicaciones completas, Mejora de habilidades técnicas',
            tecnologias: 'HTML, CSS, JavaScript, Flask, SQLite'
          },
          {
            id: 2,
            titulo: 'RestaurantApp',
            empresa: 'Proyecto Personal',
            periodo: '2024',
            ubicacion: '',
            descripcion: 'Aplicación web para gestión de restaurantes que incluye sistema de registro, autenticación de usuarios, menú digital y panel administrativo. Diseño responsive con enfoque mobile-first.',
            logros: 'Sistema completo de gestión, Autenticación de usuarios, Panel administrativo',
            tecnologias: 'HTML, CSS, JavaScript, Python, Flask, SQLite'
          },
          {
            id: 3,
            titulo: 'Portfolio Personal',
            empresa: 'Proyecto Personal',
            periodo: '2023',
            ubicacion: '',
            descripcion: 'Diseño y desarrollo de un sitio web personal para mostrar habilidades, proyectos y experiencia. Implementación de diseño moderno, animaciones y modo oscuro.',
            logros: 'Sitio web responsivo, Animaciones modernas, Modo oscuro',
            tecnologias: 'HTML, CSS, JavaScript, Responsive Design'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadExperiencias();
  }, []);

  useEffect(() => {
    const handleScrollAnimation = () => {
      const timelineItems = document.querySelectorAll('.timeline-item');
      timelineItems.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
          el.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScrollAnimation);
    handleScrollAnimation();

    return () => window.removeEventListener('scroll', handleScrollAnimation);
  }, []);

  if (loading) {
    return (
      <main className="container">
        <div className="loading">Cargando experiencias...</div>
      </main>
    );
  }

  return (
    <main className="container">
      {/* PAGE HEADER */}
      <section className="page-header">
        <h1>Mi Experiencia</h1>
        <p>Un recorrido por mi trayectoria profesional y los proyectos más relevantes en los que he trabajado.</p>
      </section>

      {error && (
        <div className="error-message" style={{ color: 'orange', marginBottom: '20px', padding: '10px', border: '1px solid orange', borderRadius: '5px' }}>
          {error}
        </div>
      )}

      {/* TIMELINE */}
      <section className="timeline">
        {experiencias.map((exp, index) => (
          <div key={exp.id || index} className="timeline-item">
            <div className="timeline-content">
              <span className="timeline-date">{exp.periodo}</span>
              <h3 className="timeline-title">{exp.titulo}</h3>
              <p className="timeline-subtitle">{exp.empresa}</p>
              <p className="timeline-description">{exp.descripcion}</p>
              {exp.logros && (
                <div style={{ marginBottom: '1rem' }}>
                  <strong>Logros:</strong>
                  <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
                    {exp.logros.split(',').map((logro, i) => (
                      <li key={i} style={{ marginBottom: '0.25rem' }}>{logro.trim()}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="timeline-tech">
                {exp.tecnologias.split(',').map((tech, i) => (
                  <span key={i} className="tech-tag">{tech.trim()}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects">
        <h2 className="section-title">Proyectos Destacados</h2>
        <div className="projects-grid">
          {experiencias.slice(0, 3).map((exp, index) => (
            <div key={exp.id || index} className="project-card">
              <div className="project-img">
                <img
                  src={`https://images.unsplash.com/photo-${index === 0 ? '1554118811-1e0d58224f24' : index === 1 ? '1460925895917-afdab827c52f' : '1551650975-87deedd944c3'}?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1147&q=80`}
                  alt={exp.titulo}
                />
              </div>
              <div className="project-content">
                <h3 className="project-title">{exp.titulo}</h3>
                <p className="project-description">{exp.descripcion.substring(0, 100)}...</p>
                <a href="#" className="project-link">Ver proyecto <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Experiencia;

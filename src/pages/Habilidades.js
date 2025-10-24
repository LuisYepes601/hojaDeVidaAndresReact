import React, { useState, useEffect } from 'react';

const Habilidades = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const skills = [
    { id: 1, category: 'frontend', name: 'HTML5', level: 90, description: 'Maquetación semántica, accesibilidad y mejores prácticas en HTML5.', icon: 'fab fa-html5' },
    { id: 2, category: 'frontend', name: 'CSS3', level: 85, description: 'Diseño responsive, Flexbox, Grid, animaciones y transformaciones CSS.', icon: 'fab fa-css3-alt' },
    { id: 3, category: 'frontend', name: 'JavaScript', level: 80, description: 'ES6+, manipulación del DOM, APIs, async/await y programación funcional.', icon: 'fab fa-js' },
    { id: 4, category: 'frontend', name: 'Bootstrap', level: 75, description: 'Desarrollo de interfaces responsive utilizando el framework Bootstrap.', icon: 'fab fa-bootstrap' },
    { id: 5, category: 'backend', name: 'Python', level: 85, description: 'Desarrollo con Python, incluyendo estructuras de datos y algoritmos.', icon: 'fab fa-python' },
    { id: 6, category: 'backend', name: 'Flask', level: 70, description: 'Desarrollo de aplicaciones web con el microframework Flask.', icon: 'fas fa-flask' },
    { id: 7, category: 'backend', name: 'SQLite', level: 75, description: 'Diseño y gestión de bases de datos SQLite para aplicaciones.', icon: 'fas fa-database' },
    { id: 8, category: 'tools', name: 'Git', level: 80, description: 'Control de versiones con Git, trabajo con branches y repositorios remotos.', icon: 'fab fa-git-alt' }
  ];

  const filteredSkills = activeCategory === 'all' ? skills : skills.filter(skill => skill.category === activeCategory);

  useEffect(() => {
    const handleScrollAnimation = () => {
      const fadeElements = document.querySelectorAll('.fade-in');
      fadeElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
          el.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScrollAnimation);
    handleScrollAnimation();

    // Animar barras de progreso
    const progressBars = document.querySelectorAll('.skill-progress');
    progressBars.forEach((bar, index) => {
      setTimeout(() => {
        bar.style.width = bar.getAttribute('data-width');
      }, index * 200);
    });

    return () => window.removeEventListener('scroll', handleScrollAnimation);
  }, [activeCategory]);

  return (
    <main className="container">
      {/* PAGE HEADER */}
      <section className="page-header fade-in">
        <h1>Mis Habilidades</h1>
        <p>Conoce las tecnologías, herramientas y lenguajes que utilizo para crear soluciones digitales innovadoras y eficientes.</p>
      </section>

      {/* SKILLS FILTER */}
      <div className="skills-categories fade-in">
        <button
          className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          Todas
        </button>
        <button
          className={`category-btn ${activeCategory === 'frontend' ? 'active' : ''}`}
          onClick={() => setActiveCategory('frontend')}
        >
          Front-end
        </button>
        <button
          className={`category-btn ${activeCategory === 'backend' ? 'active' : ''}`}
          onClick={() => setActiveCategory('backend')}
        >
          Back-end
        </button>
        <button
          className={`category-btn ${activeCategory === 'tools' ? 'active' : ''}`}
          onClick={() => setActiveCategory('tools')}
        >
          Herramientas
        </button>
      </div>

      {/* SKILLS */}
      <section className="skills-container">
        {filteredSkills.map((skill) => (
          <div key={skill.id} className="skill-card fade-in">
            <div className="skill-header">
              <div className="skill-icon">
                <i className={skill.icon}></i>
              </div>
              <h3 className="skill-name">{skill.name}</h3>
            </div>
            <div className="skill-level">
              <div
                className="skill-progress"
                data-width={`${skill.level}%`}
                style={{ width: '0%' }}
              >
                <span className="skill-percentage">{skill.level}%</span>
              </div>
            </div>
            <p className="skill-description">{skill.description}</p>
          </div>
        ))}
      </section>

      {/* CERTIFICATIONS */}
      <section className="certifications fade-in">
        <h2 className="section-title">Certificaciones</h2>
        <div className="certs-grid">
          <div className="cert-card">
            <div className="cert-header">
              <div className="cert-icon">
                <i className="fas fa-certificate"></i>
              </div>
              <div>
                <h3 className="cert-name">Desarrollo Web Frontend</h3>
                <p className="cert-org">Platzi - 2023</p>
              </div>
            </div>
            <p className="cert-date">Enero 2023</p>
          </div>

          <div className="cert-card">
            <div className="cert-header">
              <div className="cert-icon">
                <i className="fas fa-certificate"></i>
              </div>
              <div>
                <h3 className="cert-name">Python para Desarrollo Web</h3>
                <p className="cert-org">Coursera - 2022</p>
              </div>
            </div>
            <p className="cert-date">Septiembre 2022</p>
          </div>

          <div className="cert-card">
            <div className="cert-header">
              <div className="cert-icon">
                <i className="fas fa-certificate"></i>
              </div>
              <div>
                <h3 className="cert-name">Fundamentos de Bases de Datos</h3>
                <p className="cert-org">Udemy - 2022</p>
              </div>
            </div>
            <p className="cert-date">Junio 2022</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Habilidades;

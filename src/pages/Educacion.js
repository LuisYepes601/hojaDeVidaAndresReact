import React, { useEffect } from 'react';

const Educacion = () => {
  useEffect(() => {
    const handleScrollAnimation = () => {
      const educationItems = document.querySelectorAll('.education-item');
      educationItems.forEach((el) => {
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

  return (
    <main className="container">
      {/* PAGE HEADER */}
      <section className="page-header">
        <h1>Mi Formación</h1>
        <p>Mi trayectoria académica, certificaciones y cursos que han formado mi perfil como desarrollador.</p>
      </section>

      {/* EDUCATION TIMELINE */}
      <section className="education-timeline">
        <div className="education-item">
          <div className="education-content">
            <span className="education-date">2023 - Presente</span>
            <h3 className="education-title">Ingeniería de Software</h3>
            <p className="education-institution">Universidad de Cartagena</p>
            <p className="education-description">Formación en desarrollo de software, algoritmos, estructuras de datos, bases de datos y metodologías ágiles. Enfoque en el ciclo completo de desarrollo de aplicaciones.</p>
            <div className="education-courses">
              <p className="courses-title">Cursos relevantes:</p>
              <div className="courses-list">
                <span className="course-tag">Programación Orientada a Objetos</span>
                <span className="course-tag">Bases de Datos</span>
                <span className="course-tag">Estructuras de Datos</span>
                <span className="course-tag">Desarrollo Web</span>
                <span className="course-tag">Ingeniería de Software</span>
              </div>
            </div>
          </div>
        </div>

        <div className="education-item">
          <div className="education-content">
            <span className="education-date">2025</span>
            <h3 className="education-title">Bootcamp Talento Tec</h3>
            <p className="education-institution">Universidad Tecnológica de Bolívar (UTB)</p>
            <p className="education-description">Programa intensivo de desarrollo web full-stack con enfoque en las tecnologías más demandadas del mercado. Más de 400 horas de formación práctica.</p>
            <div className="education-courses">
              <p className="courses-title">Tecnologías aprendidas:</p>
              <div className="courses-list">
                <span className="course-tag">HTML5</span>
                <span className="course-tag">CSS3</span>
                <span className="course-tag">JavaScript</span>
                <span className="course-tag">Python</span>
                <span className="course-tag">Flask</span>
                <span className="course-tag">Git</span>
              </div>
            </div>
          </div>
        </div>

        <div className="education-item">
          <div className="education-content">
            <span className="education-date">2024</span>
            <h3 className="education-title">Curso de Desarrollo Frontend</h3>
            <p className="education-institution">Platzi</p>
            <p className="education-description">Especialización en desarrollo frontend moderno con enfoque en responsive design, accesibilidad y mejores prácticas de desarrollo web.</p>
            <div className="education-courses">
              <p className="courses-title">Temas cubiertos:</p>
              <div className="courses-list">
                <span className="course-tag">Responsive Design</span>
                <span className="course-tag">CSS Grid</span>
                <span className="course-tag">Flexbox</span>
                <span className="course-tag">Accesibilidad Web</span>
                <span className="course-tag">Optimización</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section className="certifications">
        <h2 className="section-title">Certificaciones</h2>
        <div className="certs-grid">
          <div className="cert-card">
            <div className="cert-header">
              <div className="cert-icon">
                <i className="fas fa-code"></i>
              </div>
              <div className="cert-info">
                <h3 className="cert-name">Frontend Developer</h3>
                <p className="cert-org">Platzi</p>
              </div>
            </div>
            <p className="cert-date">Octubre 2024</p>
            <p>Desarrollo de interfaces modernas y responsivas con las mejores prácticas de la industria.</p>
            <a href="#" className="cert-link">Ver certificado <i className="fas fa-arrow-right"></i></a>
          </div>

          <div className="cert-card">
            <div className="cert-header">
              <div className="cert-icon">
                <i className="fab fa-python"></i>
              </div>
              <div className="cert-info">
                <h3 className="cert-name">Python for Everybody</h3>
                <p className="cert-org">Coursera</p>
              </div>
            </div>
            <p className="cert-date">Julio 2024</p>
            <p>Fundamentos de programación con Python y aplicaciones en el desarrollo web.</p>
            <a href="#" className="cert-link">Ver certificado <i className="fas fa-arrow-right"></i></a>
          </div>

          <div className="cert-card">
            <div className="cert-header">
              <div className="cert-icon">
                <i className="fas fa-database"></i>
              </div>
              <div className="cert-info">
                <h3 className="cert-name">SQL Fundamentals</h3>
                <p className="cert-org">Udemy</p>
              </div>
            </div>
            <p className="cert-date">Marzo 2024</p>
            <p>Gestión y consulta de bases de datos relacionales con SQL.</p>
            <a href="#" className="cert-link">Ver certificado <i className="fas fa-arrow-right"></i></a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Educacion;

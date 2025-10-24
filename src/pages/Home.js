import React, { useEffect } from 'react';

const Home = () => {
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-in');

    const elementInView = (el, scrollOffset = 0) => {
      const elementTop = el.getBoundingClientRect().top;
      return (
        elementTop <=
        ((window.innerHeight || document.documentElement.clientHeight) - scrollOffset)
      );
    };

    const displayScrollElement = (element) => {
      element.classList.add('visible');
    };

    const handleScrollAnimation = () => {
      fadeElements.forEach((el) => {
        if (elementInView(el, 100)) {
          displayScrollElement(el);
        }
      });
    };

    window.addEventListener('scroll', handleScrollAnimation);

    // Ejecutar al cargar la página
    handleScrollAnimation();

    return () => window.removeEventListener('scroll', handleScrollAnimation);
  }, []);

  return (
    <main className="container">
      {/* PERFIL */}
      <section className="profile fade-in">
        <div className="profile-img">
          <img src="/img/profile.jpg" alt="Foto de perfil de Andrés Jaramillo" />
        </div>
        <div className="profile-info">
          <h1>Andrés Jaramillo</h1>
          <h2>Estudiante de Ingeniería de Software</h2>
          <p>
            Apasionado por el desarrollo web, con especial interés en el front-end
            y aprendizaje continuo en back-end con Flask, Python y bases de datos.
            Me gusta crear experiencias digitales atractivas y funcionales.
          </p>
          <div className="social-links">
            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            <a href="#" aria-label="GitHub"><i className="fab fa-github"></i></a>
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
          </div>
          <a href="/docs/CV-AndresJaramillo.pdf" className="btn">Descargar CV</a>
          <a href="/contacto" className="btn btn-outline">Contactar</a>
        </div>
      </section>

      {/* HABILIDADES */}
      <section className="skills fade-in">
        <h2 className="section-title">Mis Habilidades</h2>
        <div className="skills-grid">
          <div className="skill-card">
            <div className="skill-icon">
              <i className="fab fa-html5"></i>
            </div>
            <h3>Front-end</h3>
            <p>HTML5, CSS3, JavaScript, Bootstrap</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">
              <i className="fas fa-server"></i>
            </div>
            <h3>Back-end</h3>
            <p>Python, Flask, Bases de datos</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">
              <i className="fas fa-mobile-alt"></i>
            </div>
            <h3>Responsive Design</h3>
            <p>Diseños adaptables a todos los dispositivos</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">
              <i className="fas fa-tools"></i>
            </div>
            <h3>Herramientas</h3>
            <p>Git, GitHub, VS Code, Figma</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;

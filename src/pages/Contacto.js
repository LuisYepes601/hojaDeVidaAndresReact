import React, { useState } from 'react';

const Contacto = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Por favor, introduce un correo electrónico válido.');
      return;
    }

    // Simulate form submission
    alert('¡Mensaje enviado con éxito! Te contactaré pronto.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className="container">
      {/* PAGE HEADER */}
      <section className="page-header">
        <h1>Contáctame</h1>
        <p>¿Tienes un proyecto en mente? Estoy disponible para oportunidades de freelance. Contáctame y hablemos sobre cómo puedo ayudarte.</p>
      </section>

      {/* CONTACT SECTION */}
      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info">
          <div className="contact-card">
            <div className="contact-icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div className="contact-details">
              <h3>Email</h3>
              <a href="mailto:andresfernandobeltran12@gmail.com">andresfernandobeltran12@gmail.com</a>
              <p>Respuesta en menos de 24 horas</p>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <i className="fas fa-phone"></i>
            </div>
            <div className="contact-details">
              <h3>Teléfono</h3>
              <a href="tel:+573000000000">+57 300 000 0000</a>
              <p>Lunes a Viernes, 9am - 6pm</p>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div className="contact-details">
              <h3>Ubicación</h3>
              <p>Cartagena, Colombia</p>
              <p>Disponible para proyectos remotos</p>
              <div className="social-contact">
                <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                <a href="#" aria-label="GitHub"><i className="fab fa-github"></i></a>
                <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Envíame un mensaje</h2>
          <form id="contactForm" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nombre completo</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Asunto</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn">Enviar mensaje <i className="fas fa-paper-plane"></i></button>
          </form>
        </div>
      </div>

      {/* Map Section */}
      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125757.6102912157!2d-75.5376795!3d10.3910485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef6251155e5a5f3%3A0x5c3a8b367554b514!2sCartagena%2C%20Bol%C3%ADvar!5e0!3m2!1ses!2sco!4v1717023600000!5m2!1ses!2sco"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación de Cartagena, Colombia"
        ></iframe>
      </div>
    </main>
  );
};

export default Contacto;

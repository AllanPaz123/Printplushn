import React from 'react'
import "./Contactanos.css";

function ContactanosComponent() {
  return (
    <div className="container2">
    <span className="big-circle"></span>
    <img src="/img/shape.png" className="square" alt="shape" />

    <div className="form">
      {/* Info de contacto */}
      <div className="contact-info">
        <h3 className="title">Ponte en contacto con nosotros!</h3>
        <p className="text">
          En Print Plus, transformamos tus ideas en impresiones de alta
          calidad. Ofrecemos soluciones personalizadas en impresión digital,
          barniz, sublimación, digitalización, agendas personalizadas, menús
          para restaurantes, stickers, rotulación y mucho más.
        </p>

        <div className="info">
          <div className="information">
            <img src="/img/location.png" className="icon" alt="location" />
            <p>Barrio Abajo 2 cuadras y media a la derecha de Italika</p>
          </div>
          <div className="information">
            <img src="/img/email.png" className="icon" alt="email" />
            <p>printplushonduras@gmail.com</p>
          </div>
          <div className="information">
            <img src="/img/phone.png" className="icon" alt="phone" />
            <p>+504 2773-6999</p>
          </div>
          <div className="information">
            <img src="/img/phone.png" className="icon" alt="phone" />
            <p>+504 3192-5276</p>
          </div>
        </div>

        <div className="social-media">
          <p>Conecta con nosotros :</p>
          <div className="social-icons">
            <a href="#">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#">
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <div className="contact-form">
        <span className="circle one"></span>
        <span className="circle two"></span>

        <form autoComplete="off">
          <h3 className="title">Contáctanos:</h3>

          <div className="input-container">
            <input type="text" name="name" className="input" />
            <label htmlFor="name">Nombre</label>
            <span>Username</span>
          </div>

          <div className="input-container">
            <input type="email" name="email" className="input" />
            <label htmlFor="email">Correo Electrónico</label>
            <span>Email</span>
          </div>

          <div className="input-container">
            <input type="tel" name="phone" className="input" />
            <label htmlFor="phone">Celular</label>
            <span>Phone</span>
          </div>

          <div className="input-container textarea">
            <textarea name="message" className="input"></textarea>
            <label htmlFor="message">Mensaje</label>
            <span>Message</span>
          </div>

          <input type="submit" value="Enviar" className="btn" />
        </form>
      </div>
    </div>
  </div>
  )
}

export default ContactanosComponent

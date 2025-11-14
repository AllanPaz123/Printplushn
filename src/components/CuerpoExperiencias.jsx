import React, { useState, useEffect } from 'react';
import './CuerpoExperiencias.css';

function CuerpoExperiencias() {

  const Servicio = ({ titulo, descripcion, imagenes }) => (
    <div className="servicio">
      <div className="contenido">
        <h2>{titulo}</h2>
        <p>{descripcion}</p>
        <button>Ver más</button>
      </div>
  
      <div className="imagenes">
        {imagenes.map((imagen, index) => (
          <img key={index} src={imagen.src} alt={imagen.alt} />
        ))}
      </div>
    </div>
  );


  return (
     <div className="servicios-container">
      <Servicio
        titulo="Impresión Digital"
        descripcion="Ofrecemos impresión de alta calidad en papeles como bond, satinado, lino, opalina y más. Ideal para folletos, tarjetas, calendarios, revistas y otros."
        imagenes={[
          { src: "/imagenes/CartaPresentacion.jpg", alt: "Impresión digital 1" },
         /* { src: "/imagenes/CartaPresentacion.jpg", alt: "Impresión digital 2" },*/
          { src: "/imagenes/CartaPresentacion.jpg", alt: "Impresión digital 3" }
        ]}
      />

      <Servicio
        titulo="Formato Grande"
        descripcion="Impresión para banners, viniles, microperforados y planos. Ideal para destacar tu marca con gran visibilidad."
        imagenes={[
          { src: "/images/formato1.jpg", alt: "Formato grande 1" },
          { src: "/images/formato2.jpg", alt: "Formato grande 2" },
          { src: "/images/formato3.jpg", alt: "Formato grande 3" }
        ]}
      />

      <Servicio
        titulo="Sublimación"
        descripcion="Personaliza tazas, camisas, bolsas, llaveros, mousepads y más. Variedad de materiales y diseños disponibles."
        imagenes={[
          { src: "/images/sublimacion1.jpg", alt: "Sublimación 1" },
          { src: "/images/sublimacion2.jpg", alt: "Sublimación 2" },
          { src: "/images/sublimacion3.jpg", alt: "Sublimación 3" }
        ]}
      />
    </div>
    /*
    <div className="productos-container">
      <div className="text-section">
        <h4>NUESTRA OFERTA</h4>
        <h1>Productos</h1>
        <p>
          Las soluciones de impresión de los equipos Ricoh son dinámicas, de gran rendimiento y con tecnología de alta calidad para incorporar agilidad, simplicidad y seguridad a su ambiente de trabajo.
        </p>
        <button>Conoce más</button>
      </div>
      <div className="image-section">
        <img src="/imagenes/CartaPresentacion.jpg" alt="Impresora detrás" className="back" />
        <img src="/imagenes/CartaPresentacion.jpg" alt="Impresora frente" className="front" />
      </div>
    </div>
*/
  )
}

export default CuerpoExperiencias

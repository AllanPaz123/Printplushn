
import React, { useEffect } from 'react';
import './CuerpoInicio.css'; // Importante tener el CSS actualizado

function CuerpoInicio() {

//aqui solo anima una vez al cargar la pagina, si quieres que se mantenga animando cada vez que se ve el elemento, puedes quitar el useEffect y dejar el IntersectionObserver como esta:
  useEffect(() => {
    const elements = document.querySelectorAll('.scroll-fade-in');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    });
  
    elements.forEach(el => observer.observe(el));
  
    return () => elements.forEach(el => observer.unobserve(el));
  }, []);

 // este escrolea hacia arriba y hacia abajo:
  


/*
useEffect(() => {
  const elements = document.querySelectorAll('.scroll-fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      } else {
        entry.target.classList.remove('visible'); // ← Quita la clase al salir
      }
    });
  }, {
    threshold: 0.1, // Puedes ajustar este valor si lo necesitas
  });

  elements.forEach(el => observer.observe(el));

  return () => elements.forEach(el => observer.unobserve(el));
}, []);
*/
  return (


<>
    
<center><section className="conte1 py-1">
      <div className="company-description2 scroll-fade-in">
        <div>
        <h1>Print Plus</h1>
      <p>
        En <strong>Print Plus</strong>, transformamos tus ideas en impresiones de alta calidad. Nos especializamos en servicios como 
        <strong> barniz, impresión digital, sublimación, digitalización, agendas personalizadas, menús para restaurantes, stickers, rotulación y mucho más</strong>.
      </p>
      <p>
        Ofrecemos soluciones creativas y funcionales para empresas, emprendedores y particulares que buscan destacar visualmente en cada detalle.
        Nuestro compromiso es entregar productos con acabados profesionales y tiempos de entrega confiables, descubre que mas podemos ofrecerte.
      </p>
      <p>
        <strong>Contáctanos:</strong> <a href="mailto:printplushn@gmail.com">printplushn@gmail.com</a><br/>
        <br/>
        <strong>Celular:</strong> +504 9454-0872<br />
        <strong>Teléfono:</strong> +504 2280-2580
      </p>

      <center><a href="ProductosServicios.html">Conoce Más</a></center>
        </div>
        <img src="imagenes/Puerta2.jpg" alt="logo con desc" />
      </div>
    </section></center>

    <div className="print-section">
      
  
      <div className="content-wrapper">
        {/* Imagen 1 */}
        <div
           className="image scroll-fade-in"
          style={{ backgroundImage: "url('/imagenes/papeleria.jpeg')" }}
        ></div>
    
        {/* Descripción */}
       <div className="company-description scroll-fade-in">
         <h1>Impresiónes</h1>
         <p>
            En <strong>Print Plus</strong>, ofrecemos una amplia variedad de opciones de impresión para satisfacer todas tus necesidades.
        </p>
         <p>
          <strong>Tamaños disponibles:</strong><br/>
              Carta, Oficio/Legal, Tabloide, 12x18, 13x19
         </p>
         <p>
          <strong>Tipos de papel:</strong><br/>
           Bond, Satinado, Sticker, Lino, Cartoncillo
         </p>
         <p>
         Nos especializamos en entregar productos con acabados de alta calidad, ideales para presentaciones profesionales, promocionales y personales.
        </p>
        <center><a href="ProductosServicios.html">Conoce Más</a></center>
       </div>
    
        {/* Imagen 2 */}
        <div
           className="image scroll-fade-in"
          style={{ backgroundImage: "url('/imagenes/CartaPresentacion.jpg')" }}
        ></div>
    
        
    
      </div>

      <div className="content-wrapper">
        
    
        {/* Descripción */}
      <div className="company-description scroll-fade-in">
        <h1>Tarjetas de Presentación</h1>

        <p>
         En <strong>Print Plus</strong>, creamos tarjetas de presentación que reflejan la identidad
         y profesionalismo de tu marca o proyecto personal.
        </p>

        <p>
        <strong>Tipos de papel utilizados:</strong><br />
        Lino, Opalina, Cartoncillo, entre otros.
        </p>

        <p>
        Ofrecemos acabados de alta calidad y opciones personalizadas para asegurar
        que tu primera impresión sea siempre la mejor.
        </p>

        <center>
        <a href="ProductosServicios.html">Conoce Más</a>
        </center>
      </div>

        {/* Imagen 1 */}
        <div
           className="image scroll-fade-in"
          style={{ backgroundImage: "url('/imagenes/cartelCampa.jpg')" }}
        ></div>
        
        {/* Descripción */}
    <div className="company-description scroll-fade-in">
      <h1>Carteles</h1>

      <p>
        En <strong>Print Plus</strong>, diseñamos e imprimimos carteles impactantes y de alta calidad
        para captar la atención en cualquier entorno.
     </p>

      <p>
       <strong>Tipos de papel utilizados:</strong><br />
        Bond, Satinado, Opalina, Cartoncillo, entre otros.
      </p>

       <p>
         Ideales para promociones, eventos, campañas publicitarias y señalización,
         nuestros carteles combinan durabilidad y excelente presentación visual.
       </p>

       <center>
        <a href="ProductosServicios.html">Conoce Más</a>
       </center>
      </div>
    </div>

    <div className="content-wrapper">
        {/* Imagen 1 */}
        <div
           className="image scroll-fade-in"
          style={{ backgroundImage: "url('/imagenes/stickers.jpg')" }}
        ></div>
    
        {/* Descripción */}
        <div className="company-description scroll-fade-in">
        <h1>Personalización</h1>

        <p>
         Personaliza lo que quieras, desde <strong>stickers</strong> hasta tu <strong>ropa</strong> y mucho más.
         Ofrecemos una gran variedad de productos que puedes personalizar a tu gusto, con diseños únicos y acabados de calidad.
       </p>

       <p>
        <strong>Algunos artículos personalizables incluyen:</strong><br />
        Gorras, camisetas, pantalones, llaveros, bolsas, termos, tazas, mochilas, libretas y mucho más.
       </p>

       <p>
        Ya sea para uso personal, promocional o para regalar, en <strong>Print Plus</strong> convertimos tus ideas en productos únicos.
        Da click en <strong>Conoce Más</strong> para descubrir todos nuestros servicios.
       </p>

       <center>
       <a href="ProductosServicios.html" style={{ marginTop: '10px', display: 'inline-block' }}>
        Conoce Más
       </a>
       </center>
     </div>
    
        {/* Imagen 2 */}
        <div
           className="image scroll-fade-in"
          style={{ backgroundImage: "url('/imagenes/tasas.jpg')" }}
        ></div>
    
        
    
      </div>

    </div>  
    
     
</>
    
    
  );
}

export default CuerpoInicio;

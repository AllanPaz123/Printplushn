import React, { useState, useEffect } from 'react';
import './BannerPrincipal.css';

function BannerPrincipal() {
  const images = [
    'imagenes/banner/bannerSalida.jpg',
    'imagenes/banner/bannerJYJ2.jpg',
    'imagenes/banner/tarjetas.jpg',
    
  ];

  const [currentImage, setCurrentImage] = useState(images[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => {
        const currentIndex = images.indexOf(prevImage);
        const nextIndex = (currentIndex + 1) % images.length;
        return images[nextIndex];
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="banner" style={{ backgroundImage: `url(${currentImage})` }}>
      <div className="overlay"></div>
      <div className="content">
        <h2 className="fade-in">Soluciones de impresión profesional a tu medida</h2>
        <center><img className="fade-in" src="imagenes/Print_plus_logo2-removebg-preview2.png" alt="logo con desc" /></center>
        <h1 className="fade-in">¡Bienvenido a Print plus!</h1>
        <h3 className="fade-in">Tarjetas, camisetas, rótulos... ¡Todo lo que tu marca necesita!</h3>
        <a href="SobreNosotros.html" className="fade-in">Conoce Más</a>
      </div>
    </section>
  );
}

export default BannerPrincipal;
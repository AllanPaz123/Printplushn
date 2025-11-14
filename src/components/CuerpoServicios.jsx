import React, { useState } from 'react';
import './CuerpoServicios.css';
import Servicio from '../pages/Servicios'; // Asegúrate que la ruta esté correcta
import { Link } from 'react-router-dom';  // 🔹 IMPORTANTE
//rfce -------------------recordar esa vaina

const FEATURES = [
  {
    icon: "fa-solid fa-shirt",
    title: "SUBLIMACIÓN",
    desc: "!Ofrecemos sublimación para personalizar ropa, gorras, tazas, Suéteres y mucho mas!",
  },
  {
    icon: "fa-solid fa-print",
    title: "IMPRESIÓNES",
    desc: "¡Ofrecemos impresiónes en todo tipo de texturas y en todo tipo de materiales!",
  },
  {
    icon: "fa-solid fa-gift",
    title: "PERSONALIZACIÓNES",
    desc: "¡Ofrecemos personalizaciónes en todo tipo de accesorios!",
  },
  {
    icon: "fa-solid fa-headset",
    title: "CONTÁCTANOS",
    desc: "CEL. 9454-0872",
  },
];

const CATEGORIES = [
  { className: "category-moca",  label: "Impresión Digital", anchor: "category-moca" },
  { className: "category-expreso",  label: "Formato Grande", anchor: "category-expreso"  },
  { className: "category-capuchino",  label: "Sublimación", anchor: "category-capuchino"  },
];

const TOP_PRODUCTS = [
  {
    id: 1,
    img: "imagenes/servicios/fenapin-removebg-preview.png",
    alt: "Cafe Irish",
    discount: "-13%",
    stars: 4,
    title1: " Impresión en General ",
    title: "Realizamos impresiones de alta calidad en diferentes tamaños (Carta, Oficio/Legal, Tabloide, 12x18 y 13x19) y con una gran variedad de tipos de papel como Bond, Satinado, Sticker, Lino y Cartoncillo, ajustándonos a tus necesidades personales o empresariales.",
    price: 4.6,
    compareAt: 5.3,
    width: "100%",   // ancho dinámico
    height: "300px" 
  },
  {
    id: 2,
    img: "imagenes/servicios/trifolio2.png",
    alt: "Cafe Inglés",
    discount: "-22%",
    stars: 3,
    title1: "Impresión de Bifolios y Trifolios",
    title: "Diseños plegables ideales para publicidad, menús, programas y presentaciones. Disponibles en papeles Bond, Satinado, Lino, Opalina y otros, para dar la mejor presentación a tu marca o evento.",
    price: 5.7,
    compareAt: 7.3,
    width: "100%",   // ancho dinámico
  height: "200px" 
  },
  {
    id: 4,
    img: "imagenes/servicios/cartel2.png",
    alt: "Cafe Helado",
    stars: null, // oculto
    title1: "Carteles",
    title:
      "Impresión llamativa para campañas publicitarias y eventos. Disponibles en papeles Bond, Satinado, Opalina y Cartoncillo.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
  height: "300px" 
   
  },
  {
    id: 3,
    img: "imagenes/servicios/tarjetas2.png" ,
    alt: "Cafe Inglés",
    discount: "-22%",
    stars: 3,
    title1: " Tarjetas de presentación",
    title: "Dale personalidad y profesionalismo a tu negocio con tarjetas impresas en papeles resistentes como Lino, Opalina y Cartoncillo.",
    price: 5.7,
    compareAt: 7.3,
    width: "100%",   // ancho dinámico
    height: "300px" 
    
  },
  
];

const TOP_PRODUCTS2 = [
  {
    id: 1,
    img: "imagenes/servicios/diploma.png",
    alt: "Cafe Helado",
    stars: null, // oculto
    title1: " Diplomas, Títulos",
    title: "Impresión formal y elegante en papeles de alta calidad como Lino, Opalina y Cartoncillo, perfectos para instituciones educativas y eventos especiales.",
    compareAt: 5.3,
    width: "100%",   // ancho dinámico
  height: "200px" 
  },
  {
    id: 2,
    img: "imagenes/servicios/folleto.png",
    alt: "Cafe Inglés",
    stars: null, // oculto
    title1: "Folletos",
    title:
      "Promociona tus productos y servicios con folletos impresos en papeles de calidad como Bond, Satinado, Lino y Opalina. Perfectos para campañas publicitarias y distribución masiva.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
  height: "200px" 
    
  },
  {
    id: 3,
    img: "imagenes/servicios/calendario2.png",
    alt: "Cafe Inglés",
    stars: null, // oculto
    title1: " Calendarios",
    title:
      "Calendarios personalizados para uso personal o corporativo, con impresión de alta calidad en Lino, Opalina o Cartoncillo.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
  height: "200px" 
  },
  {
    id: 4,
    img: "imagenes/servicios/invitacion2.jpg",
    alt: "Cafe Irish",
    discount: "-13%",
    stars: 4,
    title: "Diseños personalizados para bodas, cumpleaños y eventos especiales. Se imprimen en papeles finos como Lino, Opalina y Cartoncillo.",
    title1: " Invitaciones",
    price: 4.6,
    compareAt: 5.3,
    width: "100%",   // ancho dinámico
  height: "200px" 
    
  },
  
];

const TOP_PRODUCTS3 = [
  {
    id: 1,
    img: "imagenes/servicios/chuchi2.png",
    alt: "Cafe Irish",
    discount: "-13%",
    stars: 4,
    title: "Carpetas corporativas impresas en papeles Opalina y Cartoncillo, ideales para presentaciones y organización de documentos.",
    title1: " Carpetas",
    price: 4.6,
    compareAt: 5.3,
    width: "100%",   // ancho dinámico
    height: "300px" 
  },
  {
    id: 2,
    img: "imagenes/servicios/talonarios.png",
    alt: "Cafe Inglés",
    discount: "-22%",
    stars: 3,
    title1: "Talonarios",
    title: "Talonarios para facturación, notas o recibos, impresos en papel Bond y Papel Químico, adaptados a tu negocio.",
    price: 5.7,
    compareAt: 7.3,
    width: "100%",   // ancho dinámico
  height: "240px" 
  },
  {
    id: 3,
    img: "imagenes/servicios/agenda2.png",
    alt: "Cafe Inglés",
    stars: null, // oculto
    title1: " Agendas, cuadernillos",
    title:
      "Impresión de agendas personalizadas y cuadernillos en papeles Bond, Satinado, Cover o Cartoncillo, perfectos para oficina o promoción.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
  height: "260px" 
  },
  {
    id: 4,
    img: "imagenes/servicios/corral2.png",
    alt: "Cafe Helado",
    stars: null, // oculto
    title1: "Menú para Restaurantes",
    title:
      "Diseños duraderos y de calidad en papeles Bond, Opalina o Cartoncillo, resistentes al uso constante.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
  height: "250px" 
  },
  
];

const TOP_PRODUCTS4 = [
  {
    id: 1,
    img: "imagenes/servicios/fotos2.png",
    alt: "Cafe Irish",
    discount: "-13%",
    stars: 4,
    title: "Impresión fotográfica con colores vibrantes en papeles Bond y Satinado, ideal para conservar recuerdos o decorar espacios.",
    title1: "Fotos",
    price: 4.6,
    compareAt: 5.3,
    width: "100%",   // ancho dinámico
  height: "200px" 
  },
  {
    id: 2,

    img: "imagenes/servicios/fevistas2.png",
    alt: "Cafe Irish",
    discount: "-13%",
    stars: 4,
    title: "Producción de revistas con acabados profesionales en papeles Bond y Satinado, ideales para publicaciones informativas o comerciales.",
    title1: " Revistas",
    price: 4.6,
    compareAt: 5.3,
    width: "100%",   // ancho dinámico
   height: "200px" 

    
  },
  {
    id: 3,
    img: "imagenes/servicios/transparencia2.png",
    alt: "Cafe Inglés",
    stars: null, // oculto
    title1: " Impresión de Transparencias",
    title:
      "Impresión en papel acetato, ideal para presentaciones y proyectos escolares o profesionales.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
    height: "250px" 
  },
  {
    id: 4,
    img: "imagenes/servicios/encuadernado.png",
    alt: "Cafe Helado",
    stars: null, // oculto
    title1: " Encuadernados",
    title:
      "Encuadernados resistentes y de alta calidad en papeles Bond y Satinado, perfectos para tesis, informes o proyectos.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
    height: "200px" 
  },
  
  
];

const TOP_PRODUCTS5 = [
  {
    id: 1,
    img: "imagenes/servicios/weng2.png",
    alt: "Cafe Inglés",
    discount: "-22%",
    stars: 3,
    title1: " Etiquetas",
    title: "Etiquetas autoadhesivas en papel Sticker, perfectas para productos y empaques.",
    price: 5.7,
    compareAt: 7.3,
    width: "100%",   // ancho dinámico
   height: "280px" 
  },
  

 
  {
    id: 2,
    img: "imagenes/servicios/digitalizacion2.png",
    alt: "Cafe Inglés",
    discount: "-22%",
    stars: 3,
    title1: " Digitalización / Escaneo",
    title: "Ofrecemos un servicio de digitalización profesional que convierte tus documentos físicos en archivos digitales de alta calidad, manteniendo siempre la nitidez y fidelidad del contenido original. Escaneamos en distintos tamaños como Carta, Oficio, Legal, Tabloide/A3 y Media Carta, garantizando copias seguras, fáciles de almacenar y compartir.",
    price: 5.7,
    compareAt: 7.3,
    width: "100%",   // ancho dinámico
    height: "280px" 
  },
  /*
  {
    id: 3,
    img: "imagenes/servicios/cartel2.png",
    alt: "Cafe Inglés",
    discount: "-22%",
    stars: 3,
    title1: " Etiqueta Laminados",
    title: "Protección duradera para documentos y tarjetas, en tamaños como Carta, Media Carta y más, utilizando plastificado transparente.",
    price: 5.7,
    compareAt: 7,
    width: "100%",   // ancho dinámico
    height: "200px" 
  },*/
  
  
];


const TOP_PRODUCTS6 = [
  {
    id: 1,
    img: "imagenes/servicios/banner2.png",
    alt: "Cafe Irish",
    discount: "-13%",
    stars: 4,
    title: "Ofrecemos impresión de banners de alta calidad ideales para publicidad, eventos o promociones. Nuestros banners destacan por su durabilidad, nitidez y resistencia a las condiciones climáticas, convirtiéndose en una opción versátil y económica para dar visibilidad a tu marca o negocio.",
    title1: "Banner",
    price: 4.6,
    compareAt: 5.3,
    width: "100%",   // ancho dinámico
  height: "280px" 
  },
  {
    id: 2,
    img: "imagenes/servicios/pared2.png",
    alt: "Cafe Inglés",
    stars: null, // oculto
    title1: "Vinil Adhesivo",
    title:
      "El vinil adhesivo es una solución práctica y moderna para personalizar superficies lisas. Se adapta a paredes, vidrios, vehículos y mobiliario, ofreciendo gran adherencia y una apariencia profesional que realza la imagen de tu negocio o proyecto.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
    height: "280px" 
  },
  {
    id: 3,
    img: "imagenes/servicios/micro2.png",
    alt: "Cafe Helado",
    stars: null, // oculto
    title1: "Microperforado",
    title:
      "El vinil microperforado es ideal para ventanas y superficies de vidrio, permitiendo visibilidad desde el interior mientras proyecta tu diseño hacia el exterior. Perfecto para publicidad en vehículos, locales y oficinas con un acabado moderno y funcional.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
    height: "280px" 
  },
  {
    id: 4,
    img: "imagenes/servicios/cine.jpg",
    alt: "Cafe Helado",
    stars: null, // oculto
    title1: "Backlight",
    title:
      "La impresión en papel Backlight ofrece una calidad de imagen superior diseñada para cajas de luz. Tus anuncios, letreros o displays brillarán con intensidad y nitidez, captando miradas tanto de día como de noche.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
    height: "320px" 
  },
  
];

const TOP_PRODUCTS7 = [
  {
    id: 1,
    img: "imagenes/servicios/bannerM2.png",
    alt: "Cafe Irish",
    discount: "-13%",
    stars: 4,
    title: "Creamos banners personalizados en el tamaño exacto que necesitas. Adaptamos tu diseño a cualquier dimensión para garantizar un resultado profesional que se ajuste perfectamente a tu espacio y propósito.",
    title1: "Banner a medida",
    price: 4.6,
    compareAt: 5.3,
    width: "100%",   // ancho dinámico
    height: "360px" 
  },
  {
    id: 2,
    img: "imagenes/servicios/planos2.png",
    alt: "Cafe Inglés",
    discount: "-22%",
    stars: 3,
    title1: "Planos",
    title: "Ofrecemos impresión de planos arquitectónicos e ingenieriles con alta precisión y nitidez. Disponibles en distintos tamaños, ideales tanto para representaciones lineales como para planos gráficos a color, garantizando claridad y profesionalismo en cada detalle.",
    price: 5.7,
    compareAt: 7.3,
    width: "100%",   // ancho dinámico
  height: "360px" 
  },
  
  
];

const TOP_PRODUCTS8 = [
  {
    id: 1,
    img: "imagenes/servicios/tasas2.png",
    alt: "Cafe Irish",
    discount: "-13%",
    stars: 4,
    title: "Dale un toque único a tus momentos con nuestras tazas personalizadas. Contamos con múltiples tipos, estilos y colores, perfectas para regalos, promociones o uso personal. Diseña con imágenes, frases o logotipos para que cada sorbo sea especial.",
    title1: "Tazas Personalizadas",
    price: 4.6,
    compareAt: 5.3,
    width: "100%",   // ancho dinámico  '/public/img/categoria/tasas.jpg'
  height: "230px" 
  },
  {
    id: 2,
    img: "imagenes/servicios/luffy2.png",
    alt: "Cafe Irish",
    discount: "-13%",
    stars: 4,
    title: "Diseña camisas a tu medida con una amplia variedad de tallas y estilos. Gracias a nuestras técnicas de impresión y sublimación, logramos colores vivos y duraderos, permitiendo infinitas posibilidades de diseño para empresas, equipos o uso personal.",
    title1: "Camisas Personalizadas",
    price: 4.6,
    compareAt: 5.3,
    width: "100%",   // ancho dinámico
    height: "260px" 
  },
  {
    id: 3,
    img: "imagenes/servicios/mouse2.png",
    alt: "Cafe Inglés",
    stars: null, // oculto
    title1: "MousePad Personalizados",
    title:
      "Transforma tu espacio de trabajo con mousepads personalizados. Solo selecciona la imagen de tu preferencia y nosotros la imprimimos en alta calidad, creando un accesorio útil y llamativo que acompaña tu día a día.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
    height: "250px" 
  },
  {
    id: 4,
    img: "imagenes/servicios/mochi1.png",
    alt: "Cafe Helado",
    stars: null, // oculto
    title1: "Bolsas Personalizadas",
    title:
      "Ofrecemos bolsas y  mochilas personalizadas en diversos materiales y estilos. Perfectas para publicidad, eventos o uso personal, estas bolsas son una opción práctica, ecológica y visualmente atractiva para llevar tu marca a todas partes.",
    isTextOnly: true,
    width: "100%",   // ancho dinámico
    height: "230px" 
  },
  
];

const TOP_PRODUCTS9 = [
  {
    id: 1,
    img: "imagenes/servicios/bote2.png",
    alt: "Cafe Inglés",
    discount: "-22%",
    stars: 3,
    title1: "Botes Personalizados",
    title: "Nuestros botes personalizados combinan funcionalidad y estilo. Disponibles en diferentes materiales, tamaños y colores, son ideales para hidratarte con un diseño único que refleje tu marca, tu equipo o tu personalidad.",
    price: 5.7,
    compareAt: 7.3,
    width: "100%",   // ancho dinámico
   
  height: "300px" 
  },
  {
    id: 2,
    img: "imagenes/servicios/llave2.png",
    alt: "Cafe Inglés",
    discount: "-22%",
    stars: 3,
    title1: " Llaveros Personalizados",
    title: "Un detalle pequeño con gran impacto. Nuestros llaveros personalizados son ideales como obsequios promocionales, recuerdos o accesorios únicos. Elige tu diseño y lleva siempre contigo un artículo práctico y representativo.",
    price: 5.7,
    compareAt: 7.3,
    width: "100%",   // ancho dinámico
  height: "300px" 
  },
  {
    id: 3,
    img: "imagenes/servicios/uchija2.png",
    alt: "Cafe Inglés",
    discount: "-22%",
    stars: 3,
    title1: "Vinil Textil",
    title: "El vinil textil es la opción perfecta para personalizar prendas con diseños resistentes y de alta definición. Ideal para logotipos, nombres o ilustraciones, se aplica sobre camisas, gorras, sudaderas y más, brindando un acabado profesional.",
    price: 5.7,
    compareAt: 7.3,
    width: "100%",   // ancho dinámico
  height: "250px" 
  },
 
  
  
];



function Stars({ count }) {
  if (count == null) return null;
  const full = Math.max(0, Math.min(5, count));
  const empty = 5 - full;
  return (
    <div className="stars">
      {Array.from({ length: full }).map((_, i) => (
        <i key={`f-${i}`} className="fa-solid fa-star" />
      ))}
      {Array.from({ length: empty }).map((_, i) => (
        <i key={`e-${i}`} className="fa-regular fa-star" />
      ))}
    </div>
  );
}

function ProductCard({ p }) {
  return (
    <div className="card-product" key={p.id}>
      <div className="container-img">
        <img src={p.img} alt={p.alt}  style={{ width: p.width, height: p.height, objectFit: "cover" }}  />
         {/*  {p.discount && <span className="discount">{p.discount}</span>}
        <div className="button-group">
          <span>
            <i className="fa-regular fa-eye" />
          </span>
          <span>
            <i className="fa-regular fa-heart" />
          </span>
          <span>
            <i className="fa-solid fa-code-compare" />
          </span>
        </div> */}
       
      </div>

      {p.isTextOnly ? (
        <>
        
          <h1>{p.title1}</h1>
          <div className="content-card-product">
          {/* <h3>{p.title}</h3> */}
          <p>{p.title}</p>
          </div>
          
        </>
      ) : (
        <>
        <h1>{p.title1}</h1>
        <div className="content-card-product">
           {/* <Stars count={p.stars} /> */}
           <p>{p.title}</p>
          
          {/* <span className="add-cart">
            <i className="fa-solid fa-basket-shopping" />
          </span> */}
            {/* <p className="price">
            {p.price !== undefined ? `$${p.price.toFixed(2)}` : null}
            {p.compareAt !== undefined ? (
              <span>{`$${p.compareAt.toFixed(2)}`}</span>
            ) : null}
          </p> */}
          
        </div>
        </>
      )}
    </div>
  );
}

// ====> Componente adaptado <====
export default function CuerpoServicios() {
  return (
    <div className="cuerpo-servicios-scope">
      {/* Banner */}
      <section className="banner">
        <div className="content-banner">
        <h2>
        ¡Nos das el diseño o lo hacemos por ti! <br />
            
          </h2>
          <p>En PrintPlus nos encargamos de diseñar por ti si no cuentas con un diseño,
          asegurándonos de que tu idea se convierta en realidad con la mejor calidad.</p>
         
          {/* 🔹 Botón que lleva a Contactanos */}
    <Link to="/Contactanos" className="btn-mas-info">
      Más Información
    </Link>
        </div>
      </section>

      {/* Features */}
      <main className="main-content">
        <section className="container container-features">
          {FEATURES.map((f, idx) => (
            <div className="card-feature" key={idx}>
              <i className={f.icon} />
              <div className="feature-content">
                <span>{f.title}</span>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Top Categories */}
        <section className="container top-categories">
          <h1 className="heading-1">Categorías</h1>
          <div className="container-categories">
            {CATEGORIES.map((c, idx) => (
              <div key={idx} className={`card-category ${c.className}`}>
                <p>{c.label}</p>
                <a href={`#${c.anchor}`}>Ver más</a> {/* 🔹 Hace scroll */}
              </div>
            ))}
          </div>
        </section>

        {/* Top Products */}
        <section className="container top-products" id="category-moca">
          <h1 className="heading-1">Impresión Digital</h1>

          {/* <div className="container-options">
            <span className="active">Destacados</span>
            <span>Más recientes</span>
            <span>Mejores Vendidos</span>
          </div> */}
          

          <div className="container-products">
            {TOP_PRODUCTS.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          <div className="container-products">
            {TOP_PRODUCTS2.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          <div className="container-products">
            {TOP_PRODUCTS3.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          <div className="container-products">
            {TOP_PRODUCTS4.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          <div className="container-products">
            {TOP_PRODUCTS5.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>

          {/* Botón para ir a Contactanos */}
          <div className="contact-button-container" style={{ textAlign: "center", marginTop: "20px" }}>
          <Link to="/Contactanos" className="contact-button">
           Mas Información
          </Link>
          </div>

        </section>

        {/* Gallery */}
        <section className="gallery">
          <img src="imagenes/servicios/galeria/fenapin2.jpg" alt="Gallery Img1" className="gallery-img-1" />
          <img src="imagenes/servicios/galeria/bannerM.jpg" alt="Gallery Img2" className="gallery-img-2" />
          <img src="imagenes/servicios/galeria/menus.png" alt="Gallery Img3" className="gallery-img-3" />
          <img src="imagenes/servicios/galeria/stickers.jpg" alt="Gallery Img4" className="gallery-img-4" />
          <img src="imagenes/servicios/galeria/impre.jpg" alt="Gallery Img5" className="gallery-img-5" />
        </section>
        
        {/* Top Products */}
        <section className="container top-products"  id="category-expreso" >
          <h1 className="heading-1" >Formato Grande</h1>

          {/* <div className="container-options">
            <span className="active">Destacados</span>
            <span>Más recientes</span>
            <span>Mejores Vendidos</span>
          </div> */}
          

          <div className="container-products">
            {TOP_PRODUCTS6.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          <div className="container-products">
            {TOP_PRODUCTS7.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          {/* Botón para ir a Contactanos */}
          <div className="contact-button-container" style={{ textAlign: "center", marginTop: "20px" }}>
          <Link to="/Contactanos" className="contact-button">
           Mas Información
          </Link>
          </div>

        </section>
    
        {/* Top Products */}
        <section className="container top-products" id="category-capuchino">
          <h1 className="heading-1">Sublimacion</h1>

          {/* <div className="container-options">
            <span className="active">Destacados</span>
            <span>Más recientes</span>
            <span>Mejores Vendidos</span>
          </div> */}
          

          <div className="container-products">
            {TOP_PRODUCTS8.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          <div className="container-products">
            {TOP_PRODUCTS9.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          {/* Botón para ir a Contactanos */}
          <div className="contact-button-container" style={{ textAlign: "center", marginTop: "20px" }}>
          <Link to="/Contactanos" className="contact-button">
           Mas Información
          </Link>
          </div>

        </section>

      
      </main>
    </div>
  );
}


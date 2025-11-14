import React from 'react'
import HeaderComponent from "../components/HeaderComponent"
import BannerPrincipal from "../components/BannerPrincipal"
import CuerpoInicio from "../components/CuerpoInicio"
import ScrollToTopButton from '../components/ScrollToTopButton'
import FooterComponent from "../components/FooterComponent"
function Inicio() {
  return (
    <>
   <HeaderComponent/>
   <BannerPrincipal/>

   

   <div className="contact-boxes">
  <div className="contact-box scroll-fade-in">
    <h4>PERSONALIZACIÓNES:</h4>
    <p>¡Ofrecemos personalizaciónes en todo tipo de accesorios!</p>
  </div>
  <div className="contact-box scroll-fade-in">
  <h4>IMPRESIÓNES:</h4>
    <p>¡Ofrecemos impresiónes en todo tipo de texturas y en todo tipo de materiales!</p>
  </div>
  <div className="contact-box scroll-fade-in">
  <h4> SUBLIMACIÓN:</h4>
    <p>!Ofrecemos sublimación para personalizar ropa, gorras, tazas, Suéteres y mucho mas! </p>
  </div>
  <div className="contact-box blue scroll-fade-in">
    <h4>CONTÁCTANOS:</h4>
    <p>CEL. 9454-0872</p>
    <p>TEL. 2280-2580</p>
  </div>
</div>

<CuerpoInicio/>

   <ScrollToTopButton/>
   <FooterComponent/>
    </>
  )
}

export default Inicio

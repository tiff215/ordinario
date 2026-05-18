import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import HeroBanner from "../components/HeroBanner/HeroBanner";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import ProductGrid from "../components/ProductGrid/ProductGrid";
import ProductCard from "../components/ProductCard/ProductCard";
import Button from "../components/Button/Button";

import "./Inicio.css";

import videolateral from "../assets/laterales.mp4"

// Imágenes (agrueguen imagenes)
import cafe1 from "../assets/cafe1.jpeg";
import cafe2 from "../assets/cafe2.jpeg";
import cafe3 from "../assets/cafe3.jpeg";

function Inicio() {
  return (
    <>
      <Navbar />

     <div className="inicio-page">

        <HeroBanner />

        {/* CONTENEDOR DE FONDO ESTILO STEAM */}
        <div className="fondo-layout-steam">
          <video autoPlay loop muted playsInline className="video-steam izquierdo">
            <source src={videolateral} type="video/mp4" />
          </video>

          <video autoPlay loop muted playsInline className="video-steam derecho">
            <source src={videolateral} type="video/mp4" />
          </video>
        </div>

        {/* PRODUCTOS DESTACADOS */}
        <section className="featured-section">
          <SectionTitle 
            title="Nuestros Favoritos"
            subtitle="Los cafés más pedidos por nuestros clientes"
          />

          <ProductGrid>
            <ProductCard 
              image1={cafe1}
              image2={"https://sketchok.com/images/articles/01-cartoons/114-sanrio/26/11m.jpg"}
              name="Espresso"
              price="55"
            />

            <ProductCard 
              image1={cafe2}
              image2={"https://sketchok.com/images/articles/01-cartoons/114-sanrio/25/11m.jpg"}
              name="Cappuccino"
              price="60"
            />

            <ProductCard 
              image1={cafe3}
              image2={"https://sketchok.com/images/articles/01-cartoons/114-sanrio/57/11m.jpg"}
              name="Mocha"
              price="65"
            />
          </ProductGrid>
        </section>

        {/* SECCIÓN SOBRE NOSOTROS */}
        <section className="about-section">
          <div className="about-content">
            <h2>Sobre Nosotros</h2>
            <p>
              En Coffee House nos apasiona ofrecer café de la más alta calidad, 
              preparado con granos seleccionados y servido en un ambiente cálido 
              y acogedor en el corazón de Puebla.
            </p>
            <Button text="Conócenos más" />
          </div>
        </section>

      </div>

      <Footer />
    </>
  );
}

export default Inicio;
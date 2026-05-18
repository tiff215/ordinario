import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import ProductGrid from "../components/ProductGrid/ProductGrid";
import ProductCard from "../components/ProductCard/ProductCard";
import HeroBanner from "../components/HeroBanner/HeroBanner";

import "./Menu.css";

import cafe1 from "../assets/cafe1.jpeg";
import cafe2 from "../assets/cafe1.jpeg";
import cafe3 from "../assets/cafe3.jpeg";

import cold1 from "../assets/cold1.jpeg";
import cold2 from "../assets/cold2.jpeg";

import dessert1 from "../assets/dessert1.jpeg";
import dessert2 from "../assets/dessert2.jpeg";

function Menu() {
  return (
    <>
      <Navbar />

      <HeroBanner 
        title="Nuestro Menú" 
        subtitle="Descubre nuestras bebidas y postres artesanales" 
      />

      <div className="menu-page">

        {/* TÍTULO */}  
        <SectionTitle 
          title="Nuestro Menú"
          subtitle="Descubre nuestras bebidas y postres"
        />

        {/* CAFÉS CALIENTES */}
        <section className="menu-section">
          <h2 className="menu-category">Cafés Calientes</h2>

          <ProductGrid>
            <ProductCard 
            image1={cafe1} 
            image2={"https://sketchok.com/images/articles/01-cartoons/114-sanrio/26/11m.jpg"}
            name="Espresso" price="55" />
            <ProductCard 
            image1={cafe2} 
            image2={"https://sketchok.com/images/articles/01-cartoons/114-sanrio/25/11m.jpg"}
            name="Cappuccino" price="60" />
            <ProductCard 
            image1={cafe3} 
            image2={"https://sketchok.com/images/articles/01-cartoons/114-sanrio/57/11m.jpg"}
            name="Mocha" price="65" />
          </ProductGrid>
        </section>

        {/* BEBIDAS FRÍAS */}
        <section className="menu-section">
          <h2 className="menu-category">Bebidas Frías</h2>

          <ProductGrid>
            <ProductCard 
            image1={cold1} 
            image2={"https://www.kawaiibox.com/cdn/shop/files/hello-kitty-did-you-know-1.jpg?v=1741750025&width=1500"}
            name="Frappé" price="70" />
            <ProductCard 
            image1={cold2}
            image2={"https://i.pinimg.com/736x/5b/0e/b9/5b0eb9136217f73cd588f8b8ba8433c7.jpg"}
            name="Cold Brew" price="65" />
          </ProductGrid>
        </section>

        {/* POSTRES */}
        <section className="menu-section">
          <h2 className="menu-category">Postres</h2>

          <ProductGrid>
            <ProductCard 
            image1={dessert1}
            image2={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH08yJKzajZSvoZsPnBXh0CaErQIqWzou0ag&s"} 
            name="Cheesecake" price="80" />
            <ProductCard 
            image1={dessert2}
            image2={"https://sketchok.com/images/articles/01-cartoons/114-sanrio/35/10m.jpg"} 
            name="Brownie" price="50" />
          </ProductGrid>
        </section>

      </div>

      <Footer />
    </>
  );
}

export default Menu;
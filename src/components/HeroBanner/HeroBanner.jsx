import { useState } from "react"; 
import "./HeroBanner.css";
import Button from "../Button/Button";
import videoinicio from "../../assets/vidprincipal.mp4";

function HeroBanner({ title = "Fresh Coffee Every Day", subtitle }) {

  const [message, setMessage] = useState(
    subtitle || "Enjoy premium coffee and delicious desserts."
  );

  const changeMessage = () => {
    setMessage("The best coffee experience in town.");
  };

  return (
    <section className="hero">
      
      <video
        autoPlay
        loop
        muted
        playsInline
        className="videoprincipal"
      >
        <source src={videoinicio} type="video/mp4" />
        Tu navegador no soporta videos.
      </video>

      <div className="hero-overlay"></div>

      <div className="hero-contenido">
        
        <h2>{title}</h2>

        <p>{message}</p>

        <div className="hero-buttons-container">
          <Button text="Order Now" />

          {!subtitle && (
            <div onClick={changeMessage} className="hero-custom-click">
              <Button text="Learn More" />
            </div>
          )}
        </div>

      </div>

    </section>
  );
}

export default HeroBanner;
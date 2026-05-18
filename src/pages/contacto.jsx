// src/pages/Contacto.jsx
import { useState } from 'react'; // 1. Importamos el hook useState
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import ContactForm from '../components/ContactForm/ContactForm';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import SocialIcons from '../components/SocialIcons/SocialIcons';
import './Contacto.css';

const Contacto = () => {
  // 2. Estado para controlar si mostramos el mensaje de éxito o el formulario
  const [mensajeEnviado, setMensajeEnviado] = useState(false);

  // 3. Función que se ejecutará cuando el formulario se envíe correctamente
  const handleSuccess = () => {
    setMensajeEnviado(true);

    // El mensaje de éxito dura 6 segundos y luego regresa al formulario limpio
    setTimeout(() => {
      setMensajeEnviado(false);
    }, 6000);
  };

  return (
    <>
      <Navbar />

      <div className="contacto-page">
        <SectionTitle 
          title="Contáctanos" 
          subtitle="Estamos listos para atenderte con el mejor café de Puebla"
        />

        <div className="contacto-content">
          {/* INFORMACIÓN DE CONTACTO IERQUIERDA */}
          <div className="contact-info">
            <div className="info-item">
              <h3>Nuestra Ubicación</h3>
              <p>Av. Reforma 123, Colonia Centro<br />Puebla, Puebla, México</p>
            </div>

            <div className="info-item">
              <h3>Horarios</h3>
              <p>Lunes a Domingo<br />7:00 am - 9:00 pm</p>
            </div>

            <div className="info-item">
              <h3>Teléfono</h3>
              <p>(222) 123-4567</p>
              <p>(222) 987-6543</p>
            </div>

            <div className="info-item">
              <h3>Email</h3>
              <p>hola@cafe-aromas.com</p>
            </div>

            <div className="social-section">
              <h3>Síguenos en redes sociales</h3>
              <SocialIcons />
            </div>
          </div>

          {/* COLUMNA DEL FORMULARIO CON RENDERIZADO CONDICIONAL */}
          <div className="contact-form-section">
            {mensajeEnviado ? (
              // Si el mensaje ya se envió con éxito, mostramos este aviso
              <div className="success-message">
                <h3>¡Mensaje enviado con éxito!</h3>
                <p>Gracias por contactarnos. Te responderemos lo antes posible.</p>
              </div>
            ) : (
              // Si no se ha enviado, mostramos el formulario pasándole la función handleSuccess
              <ContactForm onSuccess={handleSuccess} />
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contacto;
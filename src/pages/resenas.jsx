import { useEffect, useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import ReviewCard from "../components/ReviewCard/ReviewCard";
import Button from "../components/Button/Button";
import "./Resenas.css";

function Resenas() {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getReviews = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/comments?_limit=6"
        );

        if (!response.ok) {
          throw new Error("No se pudieron obtener las reseñas");
        }

        const data = await response.json();
        setReviews(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getReviews();
  }, []);

  return (
    <>
      <Navbar />

      <div className="resenas-page">

        <SectionTitle
          title="Reseñas de Clientes"
          subtitle="Lo que nuestros clientes dicen sobre nosotros"
        />

        {/* Estados */}
        {loading && <p className="feedback">Cargando reseñas...</p>}
        {error && <p className="feedback error">{error}</p>}

        {!loading && !error && (
          <div className="reviews-container">
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                name={review.name}
                comment={review.body}
              />
            ))}
          </div>
        )}

        <div className="resenas-cta">
          <h3>¿Ya nos visitaste?</h3>
          <p>Déjanos tu opinión y ayúdanos a mejorar</p>
          <Button text="Escribir reseña" />
        </div>

      </div>

      <Footer />
    </>
  );
}

export default Resenas;
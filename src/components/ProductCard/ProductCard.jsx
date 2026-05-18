import "./ProductCard.css";
import Button from "../Button/Button";

function ProductCard({ image1, image2, name, price }) {
  return (
    <div className="product-card">
      <div className="imagenes">
        <img src={image1} alt={name} className="imgarriba"/>
        <img src={image2} alt={name} className="imgabajo"/>
      </div>
      

      <h3>{name}</h3>

      <p>${price}</p>

      <Button text="Buy Now" />

    </div>
  );
}

export default ProductCard;
import { useParams } from 'react-router-dom';
import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import './ProductDetails.css';
import { CartContext } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios.get(`https://e-cornamce-backend-production.up.railway.app/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-details">
      <h2>{product.name}</h2>
      {product.image && (
        <img src={`https://e-cornamce-backend-production.up.railway.app/uploads/${product.image}`} alt={product.name} />
      )}
      <p>Price: <span>${product.price}</span></p>
      <button onClick={() => { alert('Product added to cart!'); addToCart(product); }}>Add to Cart</button>
    </div>
  );
};

export default ProductDetails;
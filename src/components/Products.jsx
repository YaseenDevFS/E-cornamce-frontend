import { useEffect, useState } from 'react';
import HeadTitle from './HeadTitle';
import './product.css';
import axios from 'axios';
import { Link } from 'react-router-dom';
const YearEnd = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('https://e-cornamce-w.up.railway.app//api/products')
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error('Error fetching year-end products:', error);
      });
  }, []);

  return (
    <div>
      <HeadTitle title='Products' />
      <div className="products-list">
        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map(product => (
            <div key={product._id} className="product-card">
              {product.image && <img src={`https://e-cornamce-w.up.railway.app//uploads/${product.image}`} alt={product.name} />}
              <h3>{product.name}</h3>
              <div className="under">
                <p><span> ${product.price}</span></p>
                <Link to={`/products/${product._id}`}>
                  <button>See more</button>
                </Link>              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default YearEnd;

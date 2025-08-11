import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { loadStripe } from '@stripe/stripe-js';
import axios from 'axios';
import './Cart.css';
const Cart = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);

  if (cartItems.length === 0) return <p>Your cart is empty.</p>;
  // في Cart.jsx أو Checkout.jsx

  const stripePromise = loadStripe('pk_test_51RtWTbADxpa3cxJfXColgbhyj4nDCOkGhlGVsIbMp3pB75ndyrFfzjNDbZFQnz4Dd6vRndf4JiUywHoO8LqTOoHM00aUrCDxmx'); // المفتاح العام

  const handleCheckout = async () => {
    const stripe = await stripePromise;

    const response = await axios.post('https://e-cornamce-w.up.railway.app//api/create-checkout-session', {
      cartItems,
    });

    const session = response.data;

    await stripe.redirectToCheckout({ sessionId: session.id });
  };
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cartItems.map(item => (
        <div key={item._id} className="cart-item">
          <img src={`https://e-cornamce-w.up.railway.app//uploads/${item.image}`} alt={item.name} />
          <h3>{item.name}</h3>
          <div className="item-details">
            <p>Price: <span>${item.price} x {item.quantity}</span> </p>
            <p>Total: <span>${item.price * item.quantity}</span></p>
          </div>
          <button onClick={() => removeFromCart(item._id)}>Remove</button>
          <button onClick={handleCheckout}>Checkout</button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
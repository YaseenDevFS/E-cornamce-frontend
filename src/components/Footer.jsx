import logo from '../assets/JDJ MUSCLE.png';
import './Footer.css';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <img src={logo} alt="Logo" className="footer-logo" />
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
          <a href="/products">Products</a>
        </div>
        <hr />
        <p className="footer-copy">&copy; {new Date().getFullYear()} E-commerce. All rights reserved.</p>
      </div>
    </footer>
  );
}

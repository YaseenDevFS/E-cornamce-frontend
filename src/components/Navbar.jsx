import { useContext, useState, useEffect } from 'react';
import Logo from '../assets/logo.png';
import Cart from '../assets/shopping-cart.png'
import UserImg from '../assets/User_cicrle.png'
import { Link } from 'react-router-dom';
import './navbar.css';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext)
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setOpen(!open);
  };
  return (
    <div className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
      <div className="logo">
        <img src={Logo} alt="" />
      </div>
      <nav className='center-nav'>
        <ul>
          <Link to={'/'}>  <li onClick={() => setActive('Home')} className={active === 'Home' ? 'active' : ''}>Home</li></Link>
          <Link to={'/about'}><li onClick={() => setActive('About')} className={active === 'About' ? 'active' : ''}>About</li></Link>
          <Link to={'/products'}><li onClick={() => setActive('Hot Product')} className={active === 'Hot Product' ? 'active' : ''}>Products</li></Link>
          <Link to={'/contact'}><li onClick={() => setActive('Contact Us')} className={active === 'Contact Us' ? 'active' : ''}>Contact Us</li></Link>
        </ul>
      </nav>
      <div className="right-nav">
        <Link to={'/cart'}><img src={Cart} alt="" /></Link>
        <img onClick={toggleMenu} src={UserImg} alt="" />
      </div>
      {open && (
        <div className="dropdown-menu">
          <ul>
            {user ? (
              <>
              <Link to={'/'}><li onClick={logout}>Logout</li></Link>
              <Link style={{color: '#004AAD'}} to={'/admin'}>Start Selling</Link>
              </>


            ) :
              <>
                <Link to={'/login'}><li>Login</li></Link>
                <Link to={'/register'}><li>Register</li></Link>
              </>
            }
          </ul>
        </div>
      )}
    </div>
  )
}

export default Navbar
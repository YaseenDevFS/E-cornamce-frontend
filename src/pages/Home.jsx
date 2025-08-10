import About from "../components/About";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import YearEnd from "../components/Products";
import './Home.css'
export const Home = () => {
  return (
    <div className="home">
        <Header />
        <About />
        <YearEnd />
    </div>
  )
}
export default Home;
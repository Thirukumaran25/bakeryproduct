import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cakes from './pages/Cakes';
import Sweets from './pages/Sweets';
import Cookies from './pages/Cookies';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Login from './pages/Login';
import './App.css';



function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/category" element={<ProductDetail />} />
            <Route path="/cakes" element={<Cakes />} />
            <Route path="/sweets" element={<Sweets />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

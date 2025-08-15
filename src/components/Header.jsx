import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? " md:bg-transparent underline font-bold block px-3 py-2 rounded-md transition-colors duration-200"
      : " hover:text-pink-600 transition-colors duration-200 block px-3 py-2 md:hover:bg-transparent";

  return (
    <header className="bg-[#D99A6C] p-4  ">
      <div className=" flex lg:mx-10 items-center lg:gap-10 justify-between">
        <div>
          <h1 className="text-4xl font-bold text-amber-300">Cherii</h1>
          <p className="text-sm text-amber-300">Bakery & cakes</p>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-pink-600 focus:outline-none">
            <i className="fas fa-bars text-2xl"></i>
          </button>
        </div>

        
        <div className="hidden lg:w-[50rem] justify-items-center md:block">
          <nav className="mt-4 md:mt-0">
            <ul className="flex flex-col md:flex-row md:space-x-6 lg:text-2xl">
              <li><NavLink to="/" className={navLinkClass}>HOME</NavLink></li>
              <li><NavLink to="/about" className={navLinkClass}>ABOUT US</NavLink></li>
              <li><NavLink to="/products" className={navLinkClass}>OUR PRODUCTS</NavLink></li>
              <li><NavLink to="/blog" className={navLinkClass}>BLOG</NavLink></li>
              <li><NavLink to="/contact" className={navLinkClass}>CONTACT US</NavLink></li>
            </ul>
          </nav>
          

          <div className="relative mt-4 md:mt-0">
            <input 
              type="text" 
              placeholder="SEARCH HERE" 
              className="pl-10 bg-white shadow lg:w-[40rem] py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 "
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
        </div>
        
        
        <div className="hidden md:block items-center">
          <div className="flex space-x-2">
            <button className="text-gray-600 hover:text-pink-600 transition-colors duration-200 p-2 rounded-full hover:bg-gray-100">
              <i className="fas fa-heart text-lg"></i>
            </button>
            <button className="text-gray-600 hover:text-pink-600 transition-colors duration-200 p-2 rounded-full hover:bg-gray-100">
              <i className="fas fa-bell text-lg"></i>
            </button>
            <button className="text-gray-600 hover:text-pink-600 transition-colors duration-200 p-2 rounded-full hover:bg-gray-100">
              <i className="fas fa-shopping-bag text-lg"></i>
            </button>
          </div>
          
          <NavLink to="/login">
            <button className="bg-amber-300 hover:bg-pink-600 font-semibold py-2 w-full px-6 rounded-full transition-colors duration-200">
              LOGIN
            </button>
          </NavLink>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden mt-4">
          <nav>
            <ul className="flex flex-col space-y-2 font-medium">
              <li><NavLink to="/" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>HOME</NavLink></li>
              <li><NavLink to="/about" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>ABOUT US</NavLink></li>
              <li><NavLink to="/products" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>OUR PRODUCTS</NavLink></li>
              <li><NavLink to="/blog" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>BLOG</NavLink></li>
              <li><NavLink to="/contact" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>CONTACT US</NavLink></li>
            </ul>
          </nav>
          
          <div className="relative mt-4">
            <input 
              type="text" 
              placeholder="SEARCH HERE" 
              className="w-full pl-10 pr-4 py-2 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
          
          <div className="flex justify-between items-center mt-4">
            <div className="flex space-x-2">
              <button className="text-gray-600 hover:text-pink-600 p-2 rounded-full hover:bg-gray-100">
                <i className="fas fa-heart text-lg"></i>
              </button>
              <button className="text-gray-600 hover:text-pink-600 p-2 rounded-full hover:bg-gray-100">
                <i className="fas fa-bell text-lg"></i>
              </button>
              <button className="text-gray-600 hover:text-pink-600 p-2 rounded-full hover:bg-gray-100">
                <i className="fas fa-shopping-bag text-lg"></i>
              </button>
            </div>
            <NavLink to="/login">
              <button className="bg-amber-300 hover:bg-pink-600 text-white font-semibold py-2 px-6 rounded-full">
                LOGIN
              </button>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
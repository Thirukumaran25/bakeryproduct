

const Footer = () => {
  return (
    <footer className="bg-[#F3E5AB] text-2xl font-medium py-10">
      <div className="grid grid-cols-1 md:grid-cols-4 px-4">

        <div>
          <div className="logo mb-4 text-center">
            <h1 className="text-4xl text-amber-600">Cherii</h1>
            <p className="text-sm text-amber-600">Bakery & cakes</p>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4 ">Quick Links</h3>
          <ul className="space-y-2 ">
            <li>Privacy Policy</li>
            <li>Refund & Cancellation Policy</li>
            <li>Terms & Conditions</li>
            <li>Contact</li>
          </ul>
        </div>


        <div>
          <h3 className="text-2xl font-bold mb-4">Shop</h3>
          <ul className="space-y-2">
            <li>Cookies</li>
            <li>Muesli</li>
            <li>Granola Bars</li>
            <li>Seed Mixes</li>
            <li>Gift Boxes</li>
            <li>Super Savers</li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-2xl font-bold mb-4 text-gray-800">Contact</h3>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start">
              <i className="fas fa-map-marker-alt text-lg text-pink-600 mr-3 mt-1"></i>
              <p>No.45, Anna Salai, T. Nagar, Chennai - 600 017</p>
            </li>
            <li className="flex items-center">
              <i className="fas fa-envelope text-lg text-pink-600 mr-3"></i>
              <p>info@cherii.com</p>
            </li>
            <li className="flex items-center">
              <i className="fas fa-phone-alt text-lg text-pink-600 mr-3"></i>
              <p>+123 456 7890</p>
            </li>
          </ul>
          
          <h3 className="text-2xl font-bold mb-4 text-gray-800">Follow Us</h3>
          <div className="social-icons flex space-x-4">
            <a href="#instagram" className=" hover:text-pink-600 transition-colors">
              <i className="fab fa-instagram text-2xl"></i>
            </a>
            <a href="#linkedin" className=" hover:text-pink-600 transition-colors">
              <i className="fab fa-linkedin text-2xl"></i>
            </a>
            <a href="#facebook" className=" hover:text-pink-600 transition-colors">
              <i className="fab fa-facebook-square text-2xl"></i>
            </a>
            <a href="#youtube" className=" hover:text-pink-600 transition-colors">
              <i className="fab fa-youtube-square text-2xl"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
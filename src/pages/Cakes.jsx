import { Link } from 'react-router-dom';
import image1 from '../images/cake1.png'
import image2 from '../images/cake2.png'
import image3 from '../images/cake3.png'
import image4 from '../images/cake4.png'
import image5 from '../images/cake5.png'
import image6 from '../images/cake6.png'
import image7 from '../images/cake7.png'
import image8 from '../images/cake8.png'
import image9 from '../images/cake9.png'
import image10 from '../images/cake10.png'
import image11 from '../images/cake11.png'
import image12 from '../images/cake12.png'
import image13 from '../images/cake13.png'
import image14 from '../images/cake14.png'
import image15 from '../images/cake15.png'
import image16 from '../images/cake16.png'
import image17 from '../images/cake17.png'
import image18 from '../images/cake18.png'
import image19 from '../images/home6.png'




const Cakes = () => {
 const cakes = [
  {
   id: 1, name: "BLACK FOREST CAKE", image: image1, price: "₹600 PER KG"
  },
  {
   id: 2, name: "CHOCO DELIGHT CAKE", image: image2, price: "₹700 PER KG", link:"/"
  },
  {
   id: 3 ,name: "RED VELVET CAKE",  image: image3,price: "₹850 PER KG"
  },
  {
   id: 4, name: "VANILLA SPONGE CAKE", image: image4, price: "₹500 PER KG"
  },
  {
   id: 5, name: "BUTTERSCOTCH CAKE", image: image5, price: "₹650 PER KG"
  },
  {
   id: 6, name: "PINEAPPLE CAKE", image: image6, price: "₹550 PER KG"
  },
  {
   id: 7, name: "CHEESE CAKE", image: image7, price: "₹1200 PER KG"
  },
  {
   id: 8, name: "CARROT CAKE", image: image8, price: "₹600 PER KG"
  },
  {
   id: 9, name: "TIRAMISU CAKE", image: image9, price: "₹1250 PER KG"
  },
  {
   id: 10, name: "FRUIT CAKE", image: image10, price: "₹900 PER KG"
  },
  {
   id: 11, name: "COFFEE CAKE", image: image11, price: "₹700 PER KG"
  },
  {
   id: 12, name: "KIT KAT CAKE", image: image12, price: "₹850 PER KG"
  },
  {
   id: 13, name: "RAINBOW CAKE", image: image13, price: "₹1100 PER KG"
  },
  {
   id: 14,
   name: "OREO CAKE",
   image: image14,
   price: "₹700 PER KG"
  },
  {
   id: 15,
   name: "BLUEBERRY CAKE",
   image: image15,
   price: "₹1050 PER KG"
  },
  {
   id: 16,
   name: "RASMALAI CAKE",
   image: image16,
   price: "₹900 PER KG"
  },
  {
   id: 17,
   name: "STRABERRY CREAM CAKE",
   image: image17,
   price: "₹700 PER KG"
  },
  {
   id: 18,
   name: "CUSTOMIZE THEME CAKE",
   image: image18,
   price: "₹850 PER KG"
  },
 ];

 return (
  <div className="bg-[#FFF8F0] py-16">
      <Link to='/category'><div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">CAKES</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
          {cakes.map((cake) => (
            <div key={cake.id} className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <div className="flex h-68 items-center justify-center ">
                <img src={cake.image} alt={cake.name} className="h-full w-full object-contain" />
              </div>
              <div className="p-4 bg-[#F3E5AB] text-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-1">{cake.name}</h3>
                <p className="text-lg">From: {cake.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div></Link>
      <div className="justify-items-center bg-[#FFF8F0] h-60">
              <img className="bg-transparent h-full" src={image19} alt="" />
            </div>
    </div>
  );
};

export default Cakes;
import image1 from '../images/cookie1.png'
import image2 from '../images/cookie2.png'
import image3 from '../images/cookie3.png'
import image4 from '../images/cookie4.png'
import image5 from '../images/cookie5.png'
import image6 from '../images/cookie6.png'
import image7 from '../images/cookie7.png'
import image8 from '../images/cookie8.png'
import image9 from '../images/cookie9.png'
import image10 from '../images/cookie10.png'
import image11 from '../images/cookie11.png'
import image12 from '../images/cookie12.png'

const Cookies = () => {
  const cookies = [
    {
      id: 1,
      name: "CHOCOLATE COOKIES",
      image: image1,
      price: "₹600 PER KG"
    },
    {
      id: 2,
      name: "SUGAR COOKIES",
      image: image2,
      price: "₹700 PER KG"
    },
    {
      id: 3,
      name: "OATMEAL COOKIES",
      image: image3,
      price: "₹850 PER KG"
    },
    {
      id: 4,
      name: "SNICKERDOODLES",
      image: image4,
      price: "₹500 PER KG"
    },
    {
      id: 5,
      name: "MACARONS",
      image: image5,
      price: "₹650 PER KG"
    },
    {
      id: 6,
      name: "COCONUT COOKIES",
      image: image6,
      price: "₹550 PER KG"
    },
    {
      id: 7,
      name: "BUTTER COOKIES",
      image: image7,
      price: "₹1200 PER KG"
    },
    {
      id: 8,
      name: "ALFAJORES",
      image: image8,
      price: "₹600 PER KG"
    },
    {
      id: 9,
      name: "BISCOTTI",
      image: image9,
      price: "₹1250 PER KG"
    },
    {
      id: 10,
      name: "WHOOPIE PIES",
      image: image10,
      price: "₹900 PER KG"
    },
    {
      id: 11,
      name: "LEMON COOKIES",
      image: image11,
      price: "₹700 PER KG"
    },
    {
      id: 12,
      name: "AMARETTI COOKIES",
      image: image12,
      price: "₹850 PER KG"
    }
  ];

  return (
    <div className="bg-[#FFF8F0] py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">SWEETS</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
          {cookies.map((cake) => (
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
      </div>
    </div>
  );
};

export default Cookies;

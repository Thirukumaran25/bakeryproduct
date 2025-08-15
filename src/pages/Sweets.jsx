
import image1 from '../images/sweet1.png'
import image2 from '../images/sweet2.png'
import image3 from '../images/sweet3.png'
import image4 from '../images/sweet4.png'
import image5 from '../images/sweet5.png'
import image6 from '../images/sweet6.png'
import image7 from '../images/sweet7.png'
import image8 from '../images/sweet8.png'
import image9 from '../images/sweet9.png'
import image10 from '../images/sweet10.png'
import image11 from '../images/sweet11.png'
import image12 from '../images/sweet12.png'


const Sweets = () => {
  const sweets = [
    {
      id: 1,
      name: "MILK BARFI",
      image: image1,
      price: "₹600 PER KG"
    },
    {
      id: 2,
      name: "KAJU KATRI",
      image: image2,
      price: "₹700 PER KG"
    },
    {
      id: 3,
      name: "GULAB JAMUN",
      image: image3,
      price: "₹850 PER KG"
    },
    {
      id: 4,
      name: "RAS MALAI",
      image: image4,
      price: "₹500 PER KG"
    },
    {
      id: 5,
      name: "LADDU",
      image: image5,
      price: "₹650 PER KG"
    },
    {
      id: 6,
      name: "RASGULLA",
      image: image6,
      price: "₹550 PER KG"
    },
    {
      id: 7,
      name: "JALEBI",
      image: image7,
      price: "₹1200 PER KG"
    },
    {
      id: 8,
      name: "MYSORE PAK",
      image: image8,
      price: "₹600 PER KG"
    },
    {
      id: 9,
      name: "KAJA",
      image: image9,
      price: "₹1250 PER KG"
    },
    {
      id: 10,
      name: "TIRUNELVELI HALWA",
      image: image10,
      price: "₹900 PER KG"
    },
    {
      id: 11,
      name: "PALKOVA",
      image: image11,
      price: "₹700 PER KG"
    },
    {
      id: 12,
      name: "BENGALI MALPUA",
      image: image12,
      price: "₹850 PER KG"
    }
  ];

  return (
     <div className="bg-[#FFF8F0] py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">SWEETS</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
          {sweets.map((cake) => (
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

export default Sweets;

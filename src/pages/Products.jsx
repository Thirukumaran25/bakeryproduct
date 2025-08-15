import { Link } from "react-router-dom";
import image1 from "../images/product1.png";
import image2 from "../images/product2.png";
import image3 from "../images/product3.png";
import image4 from "../images/product4.png";
import image5 from "../images/product5.png";
import image6 from "../images/product6.png";
import image7 from "../images/product7.png";
import image8 from "../images/product8.png";
import image9 from "../images/product9.png";
import image10 from "../images/product10.png";
import image11 from "../images/product11.png";
import image12 from "../images/product12.png";
import image13 from "../images/home6.png";

const Products = () => {
  const productCategories = [
    { id: 1, name: "CAKES", image: image1, types: "20 TYPES", link: "/cakes" },
    { id: 2, name: "PASTRIES", image: image2, types: "12 TYPES" },
    {
      id: 3,
      name: "SWEETS",
      image: image3,
      types: "25 TYPES",
      link: "/sweets",
    },
    { id: 4, name: "GIFT BOX", image: image4, types: "10 TYPES" },
    { id: 5, name: "SAVORIES", image: image5, types: "34 TYPES" },
    { id: 6, name: "BREADS", image: image6, types: "14 TYPES" },
    {
      id: 7,
      name: "COOKIES & BISCUITS",
      image: image7,
      types: "19 TYPES",
      link: "/cookies",
    },
    { id: 8, name: "CREAM ROLL", image: image8, types: "4 TYPES" },
    { id: 9, name: "MUFFINS & FRUIT CAKE", image: image9, types: "18 TYPES" },
    { id: 10, name: "CHIPS", image: image10, types: "5 TYPES" },
    { id: 11, name: "CHOCOLATES", image: image11, types: "10 TYPES" },
    { id: 12, name: "RUSK", image: image12, types: "7 TYPES" },
  ];

  return (
    <div className="bg-[#FFF8F0] py-16">
      <div className="mx-10 px-4">
        <h1 className="text-3xl  font-bold text-center mb-12 text-amber-600">
          OUR PRODUCTS
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-14">
          {productCategories.map((product) => (
            <Link
              to={product.link}
              key={product.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="flex h-76 items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full"
                />
              </div>
              <div className="p-4 h-24 bg-[#F3E5AB] text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500">{product.types}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="justify-items-center bg-[#FFF8F0] h-60">
        <img className="bg-transparent h-full" src={image13} alt="" />
      </div>
    </div>
  );
};

export default Products;

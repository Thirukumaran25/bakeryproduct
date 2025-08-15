
import image2 from '../images/cake2.png'

const ProductDetail = () => {
  return (
    <div className="bg-[#FFF8F0] py-16">
      <div className=" mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10 p-8">

          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <div className="p-8 rounded-lg w-full flex justify-center">
              <img src={image2} alt="" />
            </div>
          </div>
          

          <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-6">
            <p className="text-lg text-gray-500">Cherii bakery</p>
            <h2 className="text-4xl font-bold text-gray-800">CHOCO DELIGHT CAKE</h2>
            <p className="text-gray-600 leading-relaxed">
              This delectable treat is a heavenly combination of rich, velvety chocolate and a melt-in-your-mouth texture. Whether you're a chocolate lover or looking to satisfy your sweet tooth, Choco Delight Cake is the perfect choice.
            </p>
            
            <div className="flex items-end gap-2">
              <h3 className="text-3xl font-bold text-gray-900">₹400</h3>
              <p className="text-sm text-gray-500">INCL.OF ALL TAXS</p>
            </div>
            

            <div>
              <label className="block text-gray-700 font-semibold mb-2">WEIGHT:</label>
              <div className="flex flex-wrap gap-3">
                <div className="px-4 border border-gray-300 rounded-lg cursor-pointer bg-[#d4af37] text-white font-medium shadow-md">500 G</div>
                <div className="px-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">1 KG</div>
                <div className="px-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">2 KG</div>
                <div className="px-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">3 KG</div>
                <div className="px-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">4 KG</div>
                <div className="px-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">5 KG</div>
              </div>
            </div>
        
            <div>
              <label className="block text-gray-700 font-semibold mb-2">QUANTITY:</label>
              <div className="flex items-center">
                <button className=" text-gray-700 w-10 h-10 flex items-center justify-center rounded-md hover:bg-gray-300 transition-colors">
                  <i className="fa-solid fa-minus"></i>
                </button>
                <input 
                  type="text" 
                  className="w-16 h-10 text-center border border-gray-300 rounded-md bg-white focus:outline-none" 
                  value="01" 
                  readOnly 
                />
                <button className=" text-gray-700 w-10 h-10 flex items-center justify-center rounded-md hover:bg-gray-300 transition-colors">
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <button className="w-full sm:w-auto px-6 py-3 bg-white text-[#d4af37] font-bold border border-[#d4af37] rounded-full transition-colors duration-200 hover:bg-[#d4af37] hover:text-white">
                ADD TO CART
              </button>
              <button className="w-full sm:w-auto px-6 py-3 bg-[#d4af37] text-white font-bold rounded-full transition-colors duration-200 hover:bg-[#c2a233]">
                BUY NOW
              </button>
            </div>
          </div>
        </div>
      </div>
      <div>
      <div className="max-w-7xl lg:mx-20 flex flex-col md:flex-row ">
        {/* Left side */}
        <div className="flex lg:w-1/2 flex-col gap-10 md:gap-16">
          <div className="flex items-center gap-6">
            <div className="bg-[#d9986a] rounded-full w-14 h-14 flex items-center justify-center">
              <img alt="Icon of a lock inside a shield, symbolizing secure payment" className="w-6 h-6" src="https://placehold.co/24x24/png?text=%F0%9F%94%92" />
            </div>
            <p className="text-lg font-semibold text-black">
              100%
              <span className="font-normal">
                secure payment
              </span>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="bg-[#d9986a] rounded-full w-14 h-14 flex items-center justify-center">
              <img alt="Icon of a clock with 24 inside, symbolizing 24 hour preparation time" className="w-6 h-6" src="https://placehold.co/24x24/png?text=%E2%8F%B3" />
            </div>
            <p className="text-lg font-semibold text-black">
              24
              <span className="font-normal">
                hour preparation time
              </span>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="bg-[#d9986a] rounded-full w-14 h-14 flex items-center justify-center">
              <img alt="Icon of a leaf, symbolizing vegetarian" className="w-6 h-6" src="https://placehold.co/24x24/png?text=%F0%9F%8D%90" />
            </div>
            <p className="text-lg font-semibold text-black">
              100%
              <span className="font-normal">
                vegeterian
              </span>
            </p>
          </div>
          <p className="text-base font-normal text-black max-w-md">
            ** Note that all orders will be dispatched after 24 hours **
          </p>
        </div>
        {/* Right side */}
        <div className="flex flex-col lg:w-1/2 gap-6 max-w-lg w-full">
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h2 className="font-extrabold text-xl mb-1">
              Nutrition:
            </h2>
            <p className="text-base font-normal ml-4 leading-tight">
              Serving Size (100g) (Amount per serving Calories 323 Kcal, Fat 11g, Saturated Fat 7g, Trans Fat 0g, Cholesterol 11mg, Sodium 278mg, Carbohydrate 51g, Sugar 26g, Protein 5g) “An average active adult requires 2,000 kcal energy per day, however, calorie need may vary”
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h2 className="font-extrabold text-xl mb-1">
              Ingredients:
            </h2>
            <p className="text-base font-normal ml-4 leading-tight">
              Chocolate Sponge, Sugar Syrup, Chocolate Cream, Chocolate Truffle
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h2 className="font-extrabold text-xl mb-1">
              Allergies
            </h2>
            <p className="text-base font-normal ml-4 leading-tight">
              Allergy Advice: Contains: Milk Made in factory that also handles: Celery, Mustard, Sesame, Peanuts, Tree Nuts, Soya, Milk and Milk Products
            </p>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default ProductDetail;
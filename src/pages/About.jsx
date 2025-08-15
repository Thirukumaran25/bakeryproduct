import React from 'react';
import image1 from '../images/about1.png'
import image2 from '../images/about2.png'
import image3 from '../images/about3.png'

const About = () => {
  return (
    <div className="bg-[#FFF8F0] py-16">
      <div className=" px-4">
        <h1 className="text-3xl font-bold text-center text-amber-600">ABOUT US</h1>
        <div className="lg:flex text-center lg:mx-14">
          <div className="lg:p-8 leading-6 text-2xl font-semibold lg:w-2/3 ">
            <h3 className="">Baking From the Heart Since 2012</h3>
            <p className="mb-4 ">
              At Cherii Bakery, every loaf, pastry, and cake tells a story. What started as a small kitchen passion has blossomed into a community favorite. We believe in using time-honored recipes, fresh local ingredients, and a generous sprinkle of love in every bite.
            </p>
            <p className="mb-4 ">
              Our mission is to bring joy through handcrafted baked goods made daily with care and dedication. Whether it's your morning bread or a special occasion cake, we treat each creation as if it's for family.
            </p>
            <p>
              We're proud to serve our neighborhood, support local farmers, and bake a little happiness into every day.
            </p>
          </div>
          <div className="p-8 lg:w-1/3 items-center justify-center">
            <img src={image1} alt="" />
          </div>
        </div>


        <div className="lg:flex text-center lg:mx-14">
          <div className="p-8 lg:w-1/3 items-center justify-center">
            <img src={image2} alt="" />
          </div>
          <div className="lg:p-8 leading-6 text-2xl font-semibold lg:w-2/3">
            <h3 className="text-2xl font-bold mb-4 text-amber-600">OUR STORY</h3>
            <p>
              Cherii Bakery began as a home kitchen dream and quickly became a beloved neighborhood treasure. Founded on the values of quality, community, and homemade charm, we bake everything fresh each day using family recipes and locally sourced ingredients.
            </p>
          </div>
        </div>


        <h2 className="text-3xl font-bold text-center mb-12 text-amber-600">WHAT WE BELIEVE IN</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mx-6 mb-16">
          <div className="bg-white p-6 rounded-xl border shadow-lg text-center">
            <div className="text-5xl mb-4">🍞</div>
            <h3 className="text-2xl leading-6 font-bold mb-2 text-amber-600">Fresh, Handcrafted Daily</h3>
            <p className="text-2xl leading-6">Every morning, our bakers start early to bring you the freshest breads, pastries, and cakes—made from scratch using real, wholesome ingredients.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border shadow-lg text-center">
            <div className="text-5xl mb-4">🌾</div>
            <h3 className="text-2xl leading-6 font-bold mb-2 text-amber-600">Locally Sourced Ingredients</h3>
            <p className="text-2xl leading-6">We partner with local farms and suppliers to ensure the highest quality and support our community.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border shadow-lg text-center">
            <div className="text-5xl mb-4">🎂</div>
            <h3 className="text-2xl leading-6 font-bold mb-2 text-amber-600">Unique & Custom Creations</h3>
            <p className="text-2xl leading-6">From classic croissants to custom birthday cakes, we bake with creativity and care—tailored to your tastes and special occasions.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border shadow-lg text-center">
            <div className="text-5xl mb-4">☕</div>
            <h3 className="text-2xl leading-6 font-bold mb-2 text-amber-600">Warm, Welcoming Atmosphere</h3>
            <p className="text-2xl leading-6">We're more than just a bakery—we're your neighborhood spot for sweet treats, good coffee, and friendly smiles.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border shadow-lg text-center">
            <div className="text-5xl mb-4">🎓</div>
            <h3 className="text-2xl leading-6 font-bold mb-2 text-amber-600">Passion for Excellence</h3>
            <p className="text-2xl leading-6">Baking is our passion, and it shows in every detail—from the golden crust to the last crumb.</p>
          </div>
        </div>

        <div className="bg-[#F3E5AB] px-8 rounded-lg">
        <h2 className="text-3xl font-bold text-center mb-2 text-amber-600">MEET THE BAKERY</h2>
          <p className="text-center text-xl font-semibold">
            Our team is made up of passionate bakers who bring skill, creativity, and care to every product. From our Head Baker to our pastry chefs, everyone shares a commitment to quality and customer happiness.
          </p>
        </div>

        <h2 className="text-3xl py-5 font-bold text-center text-amber-600 ">COME VISIT US</h2>
        <div className="lg:flex lg:mx-28">
          <div className="lg:p-8 leading-6 text-xl font-semibold lg:w-2/3 lg:mx-16">
            <p className="mb-4 text-center">
              We're serving smiles across Tamil Nadu with many franchise locations!
            </p>
            <p className="mb-4 text-center">
              Drop by your nearest branch and enjoy our fresh, handcrafted treats.
            </p>
            <h3 className="text-2xl font-bold mb-2 text-amber-600">Head office:</h3>
            <p>Cherii bakery, <br />
             No.45, Anna Salai, T.Nagar, <br />
              Chennai-600 017, <br />
              Tamil Nadu, India.</p>
          </div>
          <div className="lg:w-1/3 items-center justify-center">
            <img src={image3} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
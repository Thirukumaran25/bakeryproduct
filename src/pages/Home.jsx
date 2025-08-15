import { Link } from 'react-router-dom';
import image1 from '../images/Home4.png'
import image5 from '../images/Frame 6.png'
import image6 from '../images/home5.png'
import image7 from '../images/home6.png'

const Home = () => {
  return (
    <div className="bg-[#F3E5AB]">
        <div className='border'>
          <Link to="/products">
           <img className='w-full' src={image1} alt="" />
          </Link>
        </div>
      <section className="py-16 bg-[#FFF8F0]">
        <div className="px-4">
          <h2 className="text-3xl md:text-4xl text-amber-600 font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white p-6 rounded-xl border shadow-lg text-center transform transition-transform duration-300 hover:scale-105">
              <div className="text-5xl mb-4 rounded-full mx-14 py-2 bg-amber-600">🍰</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Fresh, Handcrafted Daily</h3>
              <p className="text-xl">Every morning, our bakers start early to bring you the freshest breads, pastries, and cakes—made from scratch using real, wholesome ingredients.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border shadow-lg text-center transform transition-transform duration-300 hover:scale-105">
              <div className="text-5xl mb-4 rounded-full mx-14 py-2 bg-amber-600">🌾</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Locally Sourced Ingredients</h3>
              <p className="text-xl">We partner with local farms and suppliers to ensure the highest quality and support our community.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border shadow-lg text-center transform transition-transform duration-300 hover:scale-105">
              <div className="text-5xl mb-4 rounded-full mx-14 py-2 bg-amber-600">🎨</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Unique & Custom Creations</h3>
              <p className="text-xl">From classic croissants to custom birthday cakes, we bake with creativity and care—tailored to your tastes and special occasions.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border shadow-lg text-center transform transition-transform duration-300 hover:scale-105">
              <div className="text-5xl mb-4 rounded-full mx-14 py-2 bg-amber-600">☕</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Warm, Welcoming Atmosphere</h3>
              <p className="text-xl">We're more than just a bakery—we're your neighborhood spot for sweet treats, good coffee, and friendly smiles.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border shadow-lg text-center transform transition-transform duration-300 hover:scale-105">
              <div className="text-5xl mb-4 rounded-full mx-14 py-2 bg-amber-600">🎓</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Passion for Excellence</h3>
              <p className="text-xl">Baking is our passion, and it shows in every detail—from the golden crust to the last crumb.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FFF8F0]">
        <h1 className='text-3xl text-center text-amber-600 pb-8 font-bold'>OFFERS & DEALS</h1>
        <div className="px-4 text-center">
         <img src={image5} alt="" />
        </div>
      </section>

      <section className="py-16 bg-[#FFF8F0]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-amber-600">COMMON QUESTIONS FOR CUSTOMERS</h2>
          <div className='lg:flex gap-2 text-xl'>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className='border-b border-dashed'>
              <div className="font-bold  ">1. What kind of content do you post on your blog?</div>
              <div>We share baking tips, behind-the-scenes stories, recipe updates, and delicious inspiration for home bakers.</div>
            </div>
            <div className='border-b border-dashed'>
              <div className="font-bold  ">2. How often do you update the blog?</div>
              <div>We post once or twice a month. Check back regularly or subscribe to never miss a crumb!</div>
            </div>
            <div className='border-b border-dashed'>
              <div className="font-bold ">3. Can I request a blog topic or recipe?</div>
              <div>Absolutely! We love hearing from our community. Contact us or leave a comment with your suggestions.</div>
            </div>
            <div className='border-b border-dashed'>
              <div className="font-bold ">4. Are the recipes you share easy to follow for beginners?</div>
              <div>Yes! We provide clear instructions, helpful tips, and step-by-step photos to make baking accessible to everyone.</div>
            </div>
            <div className='border-b border-dashed'>
              <div className="font-bold">5. Do you feature guest posts or collaborations?</div>
              <div >We're always open to collaborating with local chefs, food bloggers, and passionate bakers in our community.</div>
            </div>
          </div>
          <div>
            <img src={image6} alt="" />
          </div>
          </div>
        </div>
      </section>
      <div className='justify-items-center bg-[#FFF8F0] h-60'>
            <img className='bg-transparent h-full' src={image7} alt="" />
      </div>

      <section className="py-16 bg-[#FFF8F0]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-amber-600">OUR CUSTOMERS LOVE</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-100 p-8 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105">
              <div className="text-gray-700 italic mb-4">
                "A hidden gem with real passion behind every bake. You can taste the quality in every bite. It's clear they care deeply about their craft."
              </div>
              <div className="font-bold text-gray-800">— Daniel K., Chef & Culinary Enthusiast</div>
            </div>
            <div className="bg-gray-100 p-8 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105">
              <div className="text-gray-700 italic mb-4">
                "The kids love the cookies—and so do I! We stop by after school for their chocolate chip cookies. Soft, gooey, and always fresh."
              </div>
              <div className="font-bold text-gray-800">— Lena W., Mom of Two</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
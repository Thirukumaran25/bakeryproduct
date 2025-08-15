import image1 from '../images/Blog1.png'
import image2 from '../images/Blog2.png'


const Blog = () => {
  return (
    <div className="bg-[#FFF8F0] py-16">
      <div className="mx-8 px-4">
        <h1 className="text-3xl font-bold text-center text-amber-600">Welcome to Our Bakery Blog</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className=" p-8 flex justify-center items-center">
            <img src={image1} alt="" />
          </div>
          <div className="p-8 text-center">
            <h3 className="text-2xl font-semibold mb-4 ">Fresh Bakes, Sweet Stories & Artisan Inspiration</h3>
            <p className="text-2xl font-semibold">
              Welcome to the Cherii Bakery blog, where we share our passion for baking, behind-the-scenes stories, and delicious inspiration. Whether you're a seasoned baker, a food lover, or simply someone who appreciates the art of fresh bread, you'll find something to inspire you here.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 ">
          <div className="p-8">
            <h3 className="text-2xl font-bold mb-8 text-amber-600">What You'll Find Here:</h3>
            <div className="space-y-4">
              <div className='mb-8'>
                <h4 className="text-2xl font-semibold mb-3 text-[#D99A6C]">Behind-the-Scenes Stories</h4>
                <p className="text-2xl">Peek into our kitchen, meet our bakers, and learn about the passion that goes into creating every pastry, cake, and loaf.</p>
              </div>
              <div className='mb-8'>
                <h4 className="text-2xl font-semibold mb-3 text-[#D99A6C]">Seasonal Specials & New Arrivals</h4>
                <p className="text-2xl">Discover our latest menu additions, seasonal treats, and limited-edition goodies that you won't want to miss.</p>
              </div>
              <div className='mb-8'>
                <h4 className="text-2xl font-semibold mb-3 text-[#D99A6C]">Recipes & Baking Tips</h4>
                <p className="text-2xl">Try your hand at some of our favorite recipes and get expert baking tips to help you create delicious treats at home.</p>
              </div>
              <div className='mb-8'>
                <h4 className="text-2xl font-semibold mb-3 text-[#D99A6C]">Customer Spotlights & Events</h4>
                <p className="text-2xl">Celebrate our amazing customers, featured events, and the special moments we share with our community.</p>
              </div>
              <div className='mb-8'>
                <h4 className="text-2xl font-semibold mb-3 text-[#D99A6C]">Sustainability & Ingredients</h4>
                <p className="text-2xl">Learn about our ingredients, sourcing practices, and how we're working to bake for a better planet.</p>
              </div>
            </div>
          </div>
          <div className="p-8 flex justify-center items-center">
            <img src={image2} alt="" />
          </div>
        </div>

        <div className="text-center mx-16 font-semibold ">
          <p className="text-2xl text-amber-900">
            Whether you're here for mouthwatering ideas or curious about what's next in our oven, our blog is a delicious stop on your journey. Stay connected with us, leave a comment, and don't forget to subscribe so you never miss a crumb!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Blog;

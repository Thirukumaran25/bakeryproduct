import image1 from '../images/contact1.png'
import image2 from '../images/contact2.png'


const Contact = () => {
  const branches = [
    "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli (Trichy)",
    "Salem", "Tirunelveli", "Erode", "Vellore", "Thoothukudi (Tuticorin)",
    "Thanjavur", "Dindigul", "Kanchipuram", "Karur", "Nagercoil",
    "Cuddalore", "Villupuram", "Namakkal", "Tiruppur"
  ];

  return (
    <div className="py-12 bg-[#FFF8F0]">
      <div className="mx-12 px-4 md:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-center text-amber-600 mb-4">
          SEND US A MESSAGE
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          You can also use the form below to contact us directly. Our team will get back to you within 24 hours.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="rounded-lg p-8">
            <form>
              <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2">Name*</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 shadow-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2">E-Mail*</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 shadow-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2">Phone Number*</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 shadow-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2">Subject*</label>
                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full px-4 py-3 shadow-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2">Message*</label>
                <textarea
                  rows="5"
                  placeholder="Enter your message"
                  className="w-full px-4 py-3 shadow-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-500 text-white font-bold py-3 rounded-lg hover:bg-yellow-600 transition duration-300 ease-in-out transform hover:scale-105"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>

          <div className="bg-white border-l-8 border-t-8 border-[#D99A6C] shadow-xl rounded-4xl p-8 flex flex-col justify-center items-center text-center">
            <img src={image1} alt="" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center ">
          OUR BRANCHES ACROSS TAMIL NADU
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className=" p-8 flex flex-col justify-center items-center text-center">
              <img src={image2} className=' w-full h-[70rem]' alt="" />
            </div>
            <div className="p-8">
              <ul className="list-none p-0">
                {branches.map((branch, index) => (
                  <li key={index} className="flex items-center mb-2 p-3 ">
                    <span className="text-2xl font-medium">{branch}</span>
                  </li>
                ))}
              </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
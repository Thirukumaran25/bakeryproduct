import { useState } from "react";
import { Link } from "react-router-dom";
import image1 from '../images/Login.png'

const Login = () => {
  const [activeTab, setActiveTab] = useState("login");

  const activeTabClasses = "bg-[#d4af37] text-white";
  const inactiveTabClasses = "text-gray-600 hover:bg-gray-100";

  return (
          <div className="mx-8 p-6 flex flex-col">
            <div className="flex border mb-6 text-amber-600">
              <div
                className={`flex w-1/2 justify-center text-3xl items-center gap-2 py-6 font-bold cursor-pointer transition-colors duration-200 ${
                  activeTab === "login" ? activeTabClasses : inactiveTabClasses
                }`}
                onClick={() => setActiveTab("login")}
              >
                <i className="fa-solid fa-arrow-right-to-bracket"></i>
                Login
              </div>
              <div
                className={`flex w-1/2 justify-center text-3xl items-center gap-2 p-3 font-bold cursor-pointer transition-colors duration-200 ${
                  activeTab === "register"
                    ? activeTabClasses
                    : inactiveTabClasses
                }`}
                onClick={() => setActiveTab("register")}
              >
                <i className="fa-solid fa-user-plus"></i>
                Register
              </div>
            </div>

            <div className="flex-grow">
              {activeTab === "login" ? (
                <div className="flex-1 p-6 flex flex-col md:flex-row">
                  <div className="w-full md:w-1/2 items-center justify-center p-4">
                    <div >
                      <img src={image1} alt="" />
                    </div>
                  </div>
                  <div className="p-4 w-full md:w-1/2">
                    <h2 className="text-center text-3xl font-bold mb-6">
                      Login
                    </h2>
                    <form className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          E-Mail
                        </label>
                        <input
                          type="email"
                          placeholder="Enter Your E-Mail"
                          required
                          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#d4af37] focus:border-[#d4af37]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Password
                        </label>
                        <input
                          type="password"
                          placeholder="Enter Your Password"
                          required
                          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#d4af37] focus:border-[#d4af37]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2 px-4 bg-[#d4af37] text-white font-bold rounded-md hover:bg-[#c2a233] transition-colors duration-200"
                      >
                        Login
                      </button>
                    </form>
                    <p className="text-center mt-4 text-sm">
                      <Link
                        to="/forgot-password"
                        className="text-[#d4af37] hover:underline"
                      >
                        Lost Your Password?
                      </Link>
                    </p>
                    <p className="text-center mt-2 text-sm text-gray-600">
                      Don't Have An Account?{" "}
                      <span
                        className="text-[#d4af37] cursor-pointer hover:underline"
                        onClick={() => setActiveTab("register")}
                      >
                        Register
                      </span>
                    </p>
                  </div>
                </div>
              ) : (
                 <div className="flex-1 p-6 flex flex-col md:flex-row">
                <div className="w-full md:w-1/2 items-center justify-center p-4">
                    <div >
                      <img src={image1} alt="" />
                    </div>
                  </div>
                <div className="p-4 w-full md:w-1/2">
                  <h2 className="text-center text-3xl font-bold mb-6">
                    Register
                  </h2>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        E-Mail
                      </label>
                      <input
                        type="email"
                        placeholder="Enter Your E-Mail"
                        required
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#d4af37] focus:border-[#d4af37]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Password
                      </label>
                      <input
                        type="password"
                        placeholder="Enter Your Password"
                        required
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#d4af37] focus:border-[#d4af37]"
                      />
                    </div>
                    <div>
                      <label className="flex items-center text-sm text-gray-700">
                        <input
                          type="checkbox"
                          required
                          className="h-4 w-4 text-[#d4af37] border-gray-300 rounded focus:ring-[#d4af37]"
                        />
                        <span className="ml-2">
                          I Have Read And Agree To The{" "}
                          <span className="text-[#d4af37]">Terms</span> And{" "}
                          <span className="text-[#d4af37]">Privacy Policy</span>
                        </span>
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2 px-4 bg-[#d4af37] text-white font-bold rounded-md hover:bg-[#c2a233] transition-colors duration-200"
                    >
                      Register
                    </button>
                  </form>
                  <p className="text-center mt-4 text-sm text-gray-600">
                    Already Have An Account?{" "}
                    <span
                      className="text-[#d4af37] cursor-pointer hover:underline"
                      onClick={() => setActiveTab("login")}
                    >
                      Login
                    </span>
                  </p>
                </div>
                </div>
              )}
            </div>
          </div>
  );
};

export default Login;

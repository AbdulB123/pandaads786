import React from 'react';
import homeimages from "./images/homeimages/homeimages.jpg"
import { FaBullhorn, FaChartLine, FaUsers } from "react-icons/fa";
import splash1 from "./images/splashimage/splash1.jpg"
import splash2 from "./images/splashimage/splash2.jpg"
import splash3 from "./images/splashimage/splash3.jpg"
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";



const Home = () => {
  const cards = [
  {
    id: 1,
    image: splash1, // random food image
    title: "Delicious Pizza",
    description: "Savor the authentic Italian pizza made with fresh ingredients.",
  },
  {
    id: 2,
    image: splash2,
    title: "Juicy Burgers",
    description: "Grilled to perfection, our burgers are a delight in every bite.",
  },
  {
    id: 3,
    image: splash3,
    title: "Fresh Sushi",
    description: "Enjoy our fresh sushi rolls crafted by expert chefs.",
  },
];

  return (
    <>
    <div>
      <div
        className="relative w-full h-screen bg-cover bg-center flex flex-col justify-center items-center mt-[30px]"
        style={{ backgroundImage: `url(${homeimages})` }}
      >
        {/* Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Delicious Food Delivered to Your Doorstep
          </h1>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-6 rounded-lg transition duration-300 cursor-pointer">
            Order Now
          </button>
        </div>
      </div>
    </div>
     <div className="w-full h-screen flex flex-col justify-center items-center mt-[30px] bg-gray-100">
      {/* Main Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-8 px-4">
        Boost your brand with Asia's largest food and grocery and delivery network*
      </h1>

      {/* Stats Row */}
      <div className="flex flex-col md:flex-row gap-6 items-center">
        {/* Stat 1 */}
        <div className="bg-white shadow-md rounded-lg p-6 text-center w-48">
          <p className="text-2xl font-bold text-indigo-600">125M</p>
          <p className="text-gray-600">App Downloads</p>
        </div>

        {/* Stat 2 */}
        <div className="bg-white shadow-md rounded-lg p-6 text-center w-48">
          <p className="text-2xl font-bold text-indigo-600">11</p>
          <p className="text-gray-600">Markets</p>
        </div>

        {/* Stat 3 */}
        <div className="bg-white shadow-md rounded-lg p-6 text-center w-48">
          <p className="text-2xl font-bold text-indigo-600">400+</p>
          <p className="text-gray-600">Cities</p>
        </div>
      </div>
    </div>
    <div className="w-full py-20 flex flex-col justify-center items-center bg-gray-50">
      {/* Main Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 px-4">
        Power up your visibility & engagement*
      </h2>

      {/* Cards Row */}
      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Card 1 */}
        <div className="bg-white shadow-md rounded-lg p-6 text-center w-72 flex flex-col items-center">
          <FaBullhorn className="text-4xl text-indigo-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Maximise your reach</h3>
          <p className="text-gray-600">
            Amplify your campaign by connecting with your target customers right where they shop
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-md rounded-lg p-6 text-center w-72 flex flex-col items-center">
          <FaChartLine className="text-4xl text-indigo-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Boost engagement</h3>
          <p className="text-gray-600">
            Amplify your campaign by connecting with your target customers right where they shop
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-md rounded-lg p-6 text-center w-72 flex flex-col items-center">
          <FaUsers className="text-4xl text-indigo-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Maximise your reach</h3>
          <p className="text-gray-600">
            Amplify your campaign by connecting with your target customers right where they shop
          </p>
        </div>
      </div>
    </div>
     <div className="w-full py-16 px-4 bg-gray-50 flex flex-col items-center">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Explore Our Food Specials
      </h2>

      {/* Cards Container */}
      <div className="flex flex-col md:flex-row gap-6 justify-center items-center w-full">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-white shadow-lg rounded-lg overflow-hidden w-full md:w-80"
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
              <p className="text-gray-600">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
    <footer className="bg-gray-900 text-gray-200 py-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between gap-8">
        {/* Brand / Logo */}
        <div className="flex flex-col items-start">
          <h1 className="text-2xl font-bold text-white mb-4">FoodFiesta</h1>
          <p className="text-gray-400 max-w-xs">
            Delivering delicious meals from your favorite restaurants straight to your doorstep.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col">
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-500 transition">Home</a></li>
            <li><a href="#" className="hover:text-yellow-500 transition">About</a></li>
            <li><a href="#" className="hover:text-yellow-500 transition">Menu</a></li>
            <li><a href="#" className="hover:text-yellow-500 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col">
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <p>Email: support@foodfiesta.com</p>
          <p>Phone: +92 123 4567890</p>
          <p>Address: Karachi, Pakistan</p>
        </div>

        {/* Social Media */}
        <div className="flex flex-col">
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-yellow-500 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-yellow-500 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-500 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-yellow-500 transition"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} FoodFiesta. All rights reserved.
      </div>
    </footer>


    </>
    
  );
};

export default Home;

// Contact.jsx
import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="w-full flex flex-col items-center bg-gray-50">
      
      {/* Hero Section */}
      <section className="w-full bg-gray-900 text-white py-20 flex flex-col items-center px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Get in Touch</h1>
        <p className="text-gray-300 max-w-2xl">
          Have a question, feedback, or just want to say hello? Reach out to us
          and we’ll get back to you as soon as possible.
        </p>
      </section>

      {/* Contact Form & Info */}
      <section className="max-w-6xl w-full px-4 py-20 flex flex-col md:flex-row gap-12">
        {/* Contact Form */}
        <div className="flex-1 bg-white shadow-lg rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <input
              type="text"
              placeholder="Subject"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            ></textarea>
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-6 rounded-lg transition duration-300 mt-4"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex-1 flex flex-col justify-start gap-8">
          <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
          <div className="flex items-start gap-4">
            <FaPhoneAlt className="text-yellow-500 text-2xl mt-1" />
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p>+92 123 4567890</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <FaEnvelope className="text-yellow-500 text-2xl mt-1" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p>support@foodfiesta.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <FaMapMarkerAlt className="text-yellow-500 text-2xl mt-1" />
            <div>
              <h3 className="font-semibold">Address</h3>
              <p>Karachi, Pakistan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-80 bg-gray-200 flex items-center justify-center">
        <p className="text-gray-600 text-lg">[Map Placeholder]</p>
      </section>
    </div>
  );
};

export default Contact;

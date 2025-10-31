import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaDirections } from "react-icons/fa";

export default function Contact() {
  // Using Latitude & Longitude for accurate location
  const latitude = 26.394565; // Replace with actual latitude
  const longitude = 84.246584; // Replace with actual longitude

  // Function to open Google Maps with directions
  const handleGetDirections = () => {
    const googleMapsURL = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    window.location.href = googleMapsURL; // Works better on mobile
  };

  return (
    <section className="bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-extrabold text-blue-800 text-center mb-6">
          Get in Touch
        </h2>
        <p className="text-center text-gray-700 mb-8 text-lg">
          Contact us for any inquiries or visit our academy.
        </p>

        {/* Contact Information Card */}
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <div className="space-y-6">

            {/* Address */}
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-blue-600 text-2xl md:text-3xl" />
              <div>
                <p className="text-lg md:text-xl font-semibold text-gray-800">Our Address</p>
                <p className="text-gray-600 text-sm md:text-base">Sunrise Children Academy, Peuli, Hathua, Gopalganj</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-blue-600 text-2xl md:text-3xl" />
              <div>
                <p className="text-lg md:text-xl font-semibold text-gray-800">Call Us</p>
                <p className="text-gray-600 text-sm md:text-base">+91 7321832214</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-blue-600 text-2xl md:text-3xl" />
              <div>
                <p className="text-lg md:text-xl font-semibold text-gray-800">Email Us</p>
                <p className="text-gray-600 text-sm md:text-base">sunrise@gmail.com</p>
              </div>
            </div>

            {/* Get Directions Button */}
            <div className="flex justify-center">
              <button
                onClick={handleGetDirections}
                className="mt-4 flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition text-lg font-medium"
              >
                <FaDirections className="text-xl" />
                Get Directions
              </button>
            </div>

          </div>
        </div>

        {/* Google Maps Embed Without API Key */}
        <div className="mt-10">
          <h2 className="text-3xl font-bold text-blue-800 text-center mb-4">
            Find Us on Maps
          </h2>
          <iframe
            className="w-full h-80 rounded-lg shadow-lg"
            src={`https://www.google.com/maps?q=${latitude},${longitude}&output=embed`}
            allowFullScreen
          ></iframe>
        </div>

      </div>
    </section>
  );
}

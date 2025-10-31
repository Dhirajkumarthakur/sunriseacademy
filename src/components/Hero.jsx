import React from 'react';
import schoolImage from '../assets/images/schoolBg.jpg'; // ✅ make sure file name matches

export default function Hero() {
  return (
    <section
      className="relative h-screen flex flex-col items-center justify-center text-center px-6 sm:px-12"
      style={{
        backgroundImage: `url(${schoolImage})`, // ✅ fixed: added backticks and comma
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for Better Readability */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-white max-w-2xl">
        <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
          Welcome to <span className="text-yellow-400">Sunrise Children Academy</span>
        </h1>
        <p className="text-lg sm:text-xl mt-4 leading-relaxed">
          Founded by <span className="font-semibold">Ankit Kumar</span> – Nurturing Young Minds for a Bright Future
        </p>
        <button className="mt-6 px-6 py-3 bg-yellow-500 rounded-lg hover:bg-yellow-600 transition-all shadow-lg text-lg">
          Explore More
        </button>
      </div>
    </section>
  );
}

  
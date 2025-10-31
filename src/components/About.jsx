import React from "react";


const About = () => {
  return (
    <section className="bg-blue-50 py-16 px-6 md:px-12 lg:px-24" id="about">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Founder Image */}
        <div className="flex justify-center">
          <img 
            src="https://media.istockphoto.com/id/1399565382/photo/young-happy-mixed-race-businessman-standing-with-his-arms-crossed-working-alone-in-an-office.jpg?s=2048x2048&w=is&k=20&c=YmjrR4r6G_4XUliPPK3PPLHrkqKLvSY2D3ZEQewLZ38="
            alt="Founder Ankit Kumar" 
            className="w-72 sm:w-80 md:w-96 h-auto rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* About Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6 text-center md:text-left">
            About Sunrise Children Academy
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            <span className="font-semibold">Sunrise Children Academy</span>, founded by <span className="font-semibold">Ankit Kumar</span>, 
            is committed to delivering **quality education** with a focus on **holistic development**.
            Our institution provides **modern facilities**, including:
          </p>
          <ul className="list-disc list-inside mt-4 text-gray-700 text-lg space-y-2">
            <li>🖥️ <span className="font-semibold">State-of-the-Art Computer Lab</span></li>
            <li>🚌 <span className="font-semibold">Safe & Well-structured Transportation</span></li>
            <li>🏃 <span className="font-semibold">Physical Activities & Sports Programs</span></li>
            <li>🎓 <span className="font-semibold">Expert-led Navodaya Preparation</span></li>
            <li>🗣️ <span className="font-semibold">Interactive Spoken English Classes</span></li>
          </ul>

          {/* Founder Experience */}
          <div className="mt-6 p-5 bg-white rounded-lg shadow-md border-l-4 border-blue-700 hover:shadow-lg transition-all duration-300">
            <h3 className="text-xl font-semibold text-blue-900">Founder’s Experience</h3>
            <p className="text-gray-700 text-lg mt-2">
            Ankit Kumar has three years of teaching experience, including two years at Allen and one year at Unacademy. As a subject expert in Biology, Chemistry, Physics, and English, he has helped numerous students excel academically through his structured and engaging teaching methods.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

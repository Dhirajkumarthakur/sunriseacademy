




import React from 'react';

// Import local images
import transportImg from '../assets/images/schoolBus.jpg';
import computerLabImg from '../assets/images/computerLab.jpg';
import physicalActivitiesImg from '../assets/images/physicalAct.jpg';
import navodayaPreparationImg from '../assets/images/nayodyapre.jpg';
import spokenEnglishImg from '../assets/images/spokenEng.jpg';
import culturalFestImg from '../assets/images/culturalFest.avif';

// Facilities data
const facilities = [
  { name: "Transport", image: transportImg },
  { name: "Computer Lab", image: computerLabImg },
  { name: "Physical Activities", image: physicalActivitiesImg },
  { name: "Navodaya Preparation", image: navodayaPreparationImg },
  { name: "Spoken English", image: spokenEnglishImg },
  { name: "Cultural Fest", image: culturalFestImg },
];

// Facilities component
export default function Facilities() {
  return (
    <section id="facilities" className="p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-6">Our Facilities</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {facilities.map((facility) => (
          <div key={facility.name} className="bg-white p-4 shadow-lg rounded-lg">
            <img
              src={facility.image}
              alt={facility.name}
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="text-xl font-semibold mt-4">{facility.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}


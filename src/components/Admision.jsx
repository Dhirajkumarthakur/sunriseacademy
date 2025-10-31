






import React from "react";
import { FaDownload, FaFileAlt } from "react-icons/fa";



const commonDocuments = [
  "Birth Certificate",
  "Aadhar Card",
  "Passport-size Photographs",
  "Previous Class Marksheet (if applicable)",
  "Transfer Certificate (TC) from previous school (if applicable)",
  "Character Certificate (if applicable)",
  "Medical Certificate (if any)",
];

export default function Admission() {
  return (
    <section className="min-h-screen bg-gray-50 pt-24 pb-12 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-blue-700 mb-3">
            Admission Documents
          </h1>
          <p className="text-gray-600 text-lg">
            Please ensure you have the following documents ready during admission.
          </p>
        </div>

        {/* Image Section (Optional) */}
        <div className="flex justify-center mb-8">
          {/* <img
            src="/images/sunrise.png"
            alt="Admission"
            className="w-32 h-32 object-contain"
          /> */}
        </div>

        {/* Document List */}
        <div className="bg-blue-50 rounded-xl p-6 shadow-inner mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 mb-4 flex items-center gap-2">
            <FaFileAlt className="text-blue-600" /> Required Documents
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {commonDocuments.map((doc, index) => (
              <li key={index}>{doc}</li>
            ))}
          </ul>
        </div>

        {/* Download Button */}
        <div className="text-center">
          <a
            href="/Documents/admisionForm.pdf"
            download
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-blue-700 transition-all"
          >
            <FaDownload className="text-lg" /> Download Admission Form
          </a>
        </div>
      </div>
    </section>
  );
}



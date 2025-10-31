import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from 'react';
import Navbar from './components/Navbar';  // ✅ Add missing import
import Hero from './components/Hero';      // ✅ Add missing import
import Facilities from './components/Facilities';
import Contact from './components/Contact';
import Footer from './components/Footer';
import About from './components/About';
import Admission from './components/Admision'; // ✅ Fix typo in file name


export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                  <Facilities />
                </>
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/admission" element={<Admission />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

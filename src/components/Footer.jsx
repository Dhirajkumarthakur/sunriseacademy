import { FaFacebook, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-blue-700 text-white text-center p-4">
      <div className="max-w-5xl mx-auto">
        {/* Footer Text */}
        <p className="text-sm sm:text-base">
          &copy; {new Date().getFullYear()} Sunrise Children Academy | Founded by Ankit Kumar
        </p>

        {/* Social Media Links */}
        <div className="flex justify-center gap-6 mt-3">
          <a
            href="https://wa.me/yourwhatsappnumber"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-2xl hover:text-green-400 transition-all"
          >
            <FaWhatsapp />
          </a>

          <a
            href="https://facebook.com/yourfacebookprofile"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-2xl hover:text-blue-400 transition-all"
          >
            <FaFacebook />
          </a>

          <a
            href="https://linkedin.com/in/yourlinkedinprofile"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-2xl hover:text-blue-300 transition-all"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </footer>
  );
}

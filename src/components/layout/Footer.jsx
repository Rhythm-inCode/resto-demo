import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


export default function Footer() {
    const navigate = useNavigate();

  return (
    <footer className="bg-black text-gray-400 pt-16 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-left">
        
        {/* Brand */}
        <div>
          <h3 className="text-2xl text-accent mb-4 font-heading">
            Obsidian Lounge
          </h3>
          <p className="text-sm leading-relaxed">
            A modern restopub experience blending fine dining,
            handcrafted cocktails, and unforgettable nights.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li 
            onClick={() => navigate("/")}
            className="hover:text-accent cursor-pointer">Home</li>
            <li
            onClick={() => navigate("/about")} 
            className="hover:text-accent cursor-pointer">About Us</li>
            <li 
            onClick={() => navigate("/menu")}
            className="hover:text-accent cursor-pointer">Menu</li>
            <li 
            onClick={() => navigate("/gallery")}
            className="hover:text-accent cursor-pointer">Gallery</li>
            <li 
            onClick={() => navigate("/contact")}
            className="hover:text-accent cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>123 MG Road, Bengaluru</li>
            <li>+91 98765 43210</li>
            <li>reservations@obsidianlounge.com</li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div>
          <h4 className="text-white mb-4">Opening Hours</h4>
          <ul className="space-y-2 text-sm">
            <li>Mon – Thu: 4:00 PM – 12:00 AM</li>
            <li>Fri – Sat: 4:00 PM – 1:30 AM</li>
            <li>Sunday: 1:00 PM – 11:00 PM</li>
          </ul>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>© 2026 Obsidian Lounge. All rights reserved.</p>

        <div className="flex space-x-6 mt-4 md:mt-0 text-lg">
          <FaInstagram className="hover:text-accent cursor-pointer" />
          <FaFacebook className="hover:text-accent cursor-pointer" />
          <FaTwitter className="hover:text-accent cursor-pointer" />
        </div>
      </div>
    </footer>
  );
}

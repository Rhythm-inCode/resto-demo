import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthModal from "../AuthModal";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/80 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          {/* LOGO */}
          <h1
            className="text-2xl font-serif text-accent cursor-pointer"
            onClick={() => navigate("/")}
          >
            Obsidian
          </h1>

          {/* DESKTOP NAV LINKS */}
          <div className="hidden md:flex space-x-8 text-gray-300">
            <Link to="/" className="hover:text-accent transition">Home</Link>
            <Link to="/about" className="hover:text-accent transition">About</Link>
            <Link to="/menu" className="hover:text-accent transition">Menu</Link>
            <Link to="/gallery" className="hover:text-accent transition">Gallery</Link>
            <Link to="/contact" className="hover:text-accent transition">Contact</Link>
          </div>

          {/* DESKTOP RIGHT BUTTONS */}
          <div className="hidden md:flex items-center gap-6">

            <button
              onClick={() => setShowAuth(true)}
              className="text-gray-300 hover:text-accent transition"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/contact")}
              className="bg-accent text-black px-6 py-2 rounded-full font-semibold hover:scale-[1.05] transition"
            >
              Reserve Table
            </button>

          </div>

          {/* MOBILE HAMBURGER */}
          <div className="md:hidden text-white text-2xl z-50">
            {open ? (
              <FiX onClick={() => setOpen(false)} />
            ) : (
              <FiMenu onClick={() => setOpen(true)} />
            )}
          </div>

        </div>
      </nav>

      {/* MOBILE BACKDROP */}
      {open && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* MOBILE SLIDE MENU */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 bg-black z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-8 p-10 text-white text-lg mt-20">

          <button onClick={() => { navigate("/"); setOpen(false); }}>
            Home
          </button>

          <button onClick={() => { navigate("/about"); setOpen(false); }}>
            About
          </button>

          <button onClick={() => { navigate("/menu"); setOpen(false); }}>
            Menu
          </button>

          <button onClick={() => { navigate("/gallery"); setOpen(false); }}>
            Gallery
          </button>

          <button onClick={() => { navigate("/contact"); setOpen(false); }}>
            Contact
          </button>

          <button
            onClick={() => { navigate("/contact"); setOpen(false); }}
            className="bg-accent text-black px-6 py-3 rounded-full mt-6"
          >
            Reserve Table
          </button>

          <button
            onClick={() => { setShowAuth(true); setOpen(false); }}
            className="border border-accent text-accent px-6 py-3 rounded-full"
          >
            Login
          </button>

        </div>
      </div>

      {/* AUTH MODAL */}
      <AuthModal show={showAuth} setShow={setShowAuth} />
    </>
  );
}

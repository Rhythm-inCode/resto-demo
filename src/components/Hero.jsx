import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {
    const navigate = useNavigate();

  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        className="absolute w-full h-full object-cover"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 px-6"
      >
        <div className="relative inline-block">
            <div className="absolute inset-0 blur-3xl bg-accent opacity-20"></div>

            <h1 className="relative text-5xl md:text-7xl text-accent mb-6">
                Where Evenings Become Experiences
            </h1>
        </div>

        <p className="text-gray-300 text-lg mb-8">
          Fine dining. Crafted cocktails. Unforgettable nights.
        </p>
        <div className="space-x-4">
          <button 
          onClick={() => navigate("/contact")}
          className="bg-accent text-black px-6 py-3 rounded-full font-semibold hover:opacity-90 transition">
            Reserve Table
          </button>
          <button
          onClick={() => navigate("/menu")} 
          className="border border-accent text-accent px-6 py-3 rounded-full hover:bg-accent hover:text-black transition">
            Explore Menu
          </button>
        </div>
      </motion.div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
            <div className="w-1 h-3 bg-accent mt-2 animate-bounce rounded-full"></div>
        </div>
        </div>

    </section>
  );
}

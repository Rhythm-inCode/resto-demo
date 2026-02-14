import { FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";


export default function LocationPreview() {
    const navigate = useNavigate();

  return (
    <section className="py-40 px-6 bg-black">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl text-accent mb-6">
            Visit Us Tonight
          </h2>

          <p className="text-gray-400 flex items-center gap-3 mb-3">
            <FaMapMarkerAlt className="text-accent" />
            5th Avenue, Central Business District, Bangalore
          </p>

          <p className="text-gray-400 flex items-center gap-3">
            <FaClock className="text-accent" />
            Open Daily: 12:00 PM – 1:00 AM
          </p>

          <button 
          onClick={() => navigate("/contact#map-section")}
          className="mt-8 bg-accent text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
            Get Directions
          </button>
        </motion.div>

        <motion.img
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80"
          alt="Restaurant ambience"
          className="rounded-xl shadow-2xl"
        />

      </div>
    </section>
  );
}

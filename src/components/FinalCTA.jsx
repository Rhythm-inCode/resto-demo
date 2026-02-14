import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";


export default function FinalCTA() {
    const navigate = useNavigate();

  return (
    <motion.section
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className="py-32 md:py-40 px-6 bg-primary"
    >

      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl text-accent mb-6">
          Your Table Awaits
        </h2>

        <p className="text-gray-400 mb-10 text-lg">
          Limited weekend slots available. Reserve now and experience Obsidian.
        </p>

        <button 
        onClick={() => navigate("/contact")}
        className="bg-accent text-black px-10 py-4 rounded-full font-semibold text-lg hover:scale-105 transition">
          Book A Table
        </button>
      </div>
    </motion.section>
  );
}

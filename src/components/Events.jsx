import { motion } from "framer-motion";
import { FaBriefcase, FaBirthdayCake, FaMusic } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


export default function Events() {
  const navigate = useNavigate();

  return (
    <section className="py-40 px-6 bg-black text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-4xl text-accent mb-6">
          Private Events & Celebrations
        </h2>

        <p className="text-gray-400 mb-12">
          Capacity up to 250 guests • Dedicated event manager • Custom décor
        </p>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-[#111] p-8 rounded-xl shadow-xl">
            <FaBriefcase className="text-accent text-2xl mb-4 mx-auto" />
            Corporate Evenings
          </div>

          <div className="bg-[#111] p-8 rounded-xl shadow-xl">
            <FaBirthdayCake className="text-accent text-2xl mb-4 mx-auto" />
            Birthday Celebrations
          </div>

          <div className="bg-[#111] p-8 rounded-xl shadow-xl">
            <FaMusic className="text-accent text-2xl mb-4 mx-auto" />
            Live Music Nights
          </div>
        </div>

        <button
         onClick={() => navigate("/gallery")}
        className="mt-12 bg-accent text-black px-8 py-3 rounded-full font-semibold hover:scale-105 transition">
          Enquire About Events
        </button>
      </motion.div>
    </section>
  );
}

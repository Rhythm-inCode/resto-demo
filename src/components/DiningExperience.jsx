import { motion } from "framer-motion";
import { FaLeaf, FaAward, FaFire } from "react-icons/fa";

export default function DiningExperience() {
  return (
    <section className="py-40 px-6 bg-primary">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl text-accent mb-6">
            A Dining Experience Designed to Impress
          </h2>

          <p className="text-gray-400 mb-6">
            Precision, creativity, and curated presentation define every plate.
          </p>

          <ul className="space-y-4 text-gray-400">
            <li className="flex items-center gap-3">
              <FaLeaf className="text-accent" /> Seasonal ingredient sourcing
            </li>
            <li className="flex items-center gap-3">
              <FaFire className="text-accent" /> Wood-fired cooking techniques
            </li>
            <li className="flex items-center gap-3">
              <FaAward className="text-accent" /> Award-winning executive chef
            </li>
          </ul>
        </motion.div>

        <motion.img
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80"
          alt="Fine dining"
          className="rounded-xl shadow-2xl"
        />

      </div>
    </section>
  );
}

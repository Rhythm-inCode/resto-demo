import { motion } from "framer-motion";
import { FaUtensils, FaCocktail, FaUsers, FaAward } from "react-icons/fa";
import Footer from "../components/layout/Footer";

export default function About() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden">
        
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80"
          alt="Restaurant Interior"
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70"></div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-3xl px-6"
        >
          <h1 className="text-5xl md:text-6xl text-accent mb-6">
            Our Story. Our Standard.
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed">
            Obsidian blends culinary precision with immersive ambience —
            creating evenings that feel intentional, elevated, and unforgettable.
          </p>
        </motion.div>
      </section>

      {/* STORY SECTION */}
      <section className="py-40 px-6 bg-primary">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl text-accent mb-6">
              Where It All Began
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6">
              Founded with a vision to redefine urban dining, Obsidian
              merges refined hospitality with bold culinary expression.
              Our founders sought to build more than a restaurant —
              they built a destination.
            </p>

            <p className="text-gray-400 leading-relaxed">
              From curated lighting to handcrafted cocktails, every
              detail reflects a commitment to quality and atmosphere.
            </p>
          </motion.div>

          <motion.img
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80"
            alt="Chef at work"
            className="rounded-xl shadow-2xl"
          />

        </div>
      </section>

      {/* PHILOSOPHY GRID WITH ICONS */}
      <section className="py-40 px-6 bg-black text-center">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl text-accent mb-16">
            Our Philosophy
          </h2>

          <div className="grid md:grid-cols-4 gap-10">

            <div className="bg-[#111] p-8 rounded-xl shadow-xl">
              <FaUtensils className="text-accent text-3xl mb-4 mx-auto" />
              <h3 className="text-white mb-3">Culinary Craft</h3>
              <p className="text-gray-400 text-sm">
                Precision-driven plating and globally inspired flavors.
              </p>
            </div>

            <div className="bg-[#111] p-8 rounded-xl shadow-xl">
              <FaCocktail className="text-accent text-3xl mb-4 mx-auto" />
              <h3 className="text-white mb-3">Signature Mixology</h3>
              <p className="text-gray-400 text-sm">
                Handcrafted cocktails balancing tradition and innovation.
              </p>
            </div>

            <div className="bg-[#111] p-8 rounded-xl shadow-xl">
              <FaUsers className="text-accent text-3xl mb-4 mx-auto" />
              <h3 className="text-white mb-3">Community</h3>
              <p className="text-gray-400 text-sm">
                A space designed for celebrations and connections.
              </p>
            </div>

            <div className="bg-[#111] p-8 rounded-xl shadow-xl">
              <FaAward className="text-accent text-3xl mb-4 mx-auto" />
              <h3 className="text-white mb-3">Excellence</h3>
              <p className="text-gray-400 text-sm">
                Recognized for service, ambience, and quality.
              </p>
            </div>

          </div>
        </motion.div>
      </section>

      <Footer />
    </>
  );
}

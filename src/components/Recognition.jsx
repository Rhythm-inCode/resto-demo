import { motion } from "framer-motion";

export default function Recognition() {
  return (
    <section className="py-32 px-6 bg-primary text-center">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
        {["12,000+", "4.7★", "5+"].map((value, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl text-accent">{value}</h3>
            <p className="text-gray-400 mt-2">
              {i === 0 && "Guests Served Monthly"}
              {i === 1 && "Average Google Rating"}
              {i === 2 && "Industry Awards"}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

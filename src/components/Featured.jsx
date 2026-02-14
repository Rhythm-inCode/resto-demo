import { motion } from "framer-motion";
import { FaUtensils, FaCocktail, FaBeer } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const items = [
  {
    icon: <FaUtensils />,
    title: "Truffle Butter Ribeye",
    tag: "Chef's Recommendation",
    price: "₹1,450",
    desc: "Grass-fed ribeye, rosemary smoke infusion, truffle glaze finish.",
    img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
  },
  {
    icon: <FaCocktail />,
    title: "Smoked Old Fashioned",
    tag: "Signature Cocktail",
    price: "₹750",
    desc: "Bourbon aged in charred oak with bitters and orange zest.",
    img: "https://dailyappetite.com/wp-content/uploads/2023/02/Bourbon-Old-Fashioned.jpg",
  },
  {
    icon: <FaBeer />,
    title: "Belgian Witbier",
    tag: "Craft Selection",
    price: "₹420",
    desc: "Citrus-forward premium brew served chilled at 4°C.",
    img: "https://i1.wp.com/absolutebeer.com/wp-content/uploads/2019/07/AB-Category-Witbier-Photo.jpg?w=1200&ssl=1",
  },
];


export default function Featured() {
    const navigate = useNavigate();
  return (
    <section className="py-40 px-6 bg-black">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center mb-16"
      >
        <h2 className="text-4xl text-accent mb-6">
          Signature Creations
        </h2>
        <p className="text-gray-400">
          Curated to deliver bold flavors and refined presentation.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {items.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -12 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-[#111] rounded-xl overflow-hidden shadow-2xl"
          >
            <img
              src={`${item.img}?auto=format&fit=crop&w=800&q=80`}
              alt={item.title}
              className="h-60 w-full object-cover"
            />
            <div className="p-6">
              <div className="text-accent text-xl mb-3">
                {item.icon}
              </div>
              <span className="text-accent text-sm">{item.tag}</span>
              <h3 className="text-xl text-white mt-2 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                {item.desc}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-gray-300 font-semibold">
                  {item.price}
                </span>
                <button
                onClick={() => navigate("/menu")}
                className="text-accent text-sm hover:underline cursor-pointer">
                  View Menu →
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

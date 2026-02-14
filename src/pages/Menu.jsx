import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import Footer from "../components/layout/Footer";
import {useMotionValue, useTransform, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import heroDish from "../assets/dish-cocktail.png";

/* ---------------- DATA ---------------- */

const foodMenu = {
  Starters: [
    {
      name: "Smoked Chicken Skewers",
      desc: "Charcoal grilled with house spice rub.",
      price: 420,
      img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
      popular: true,
    },
    {
      name: "Truffle Fries",
      desc: "Crispy fries with parmesan & truffle oil.",
      price: 350,
      img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707",
      veg: true,
      offer: true,
    },
    {
      name: "Crispy Calamari",
      desc: "Lightly battered, lemon aioli.",
      price: 480,
      img: "https://images.unsplash.com/photo-1562967916-eb82221dfb92",
      popular: true,
      chef: true,
      pairWith: "Negroni"
    },
    {
      name: "Paneer Tikka",
      desc: "Clay oven roasted cottage cheese.",
      price: 390,
      img: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
      veg: true,
    },
    {
      name: "Garlic Prawns",
      desc: "Butter garlic glaze, fresh herbs.",
      price: 520,
      img: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56",
    },
    {
      name: "Loaded Nachos",
      desc: "Cheese, jalapeños, house salsa.",
      price: 410,
      img: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f",
      offer: true,
      pairWith: "Negroni"
    },
  ],

  Mains: [
    {
      name: "Truffle Butter Ribeye",
      desc: "Rosemary smoke infusion.",
      price: 1450,
      img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
      popular: true,
      chef: true,
      pairWith: "Cosmopolitan"
    },
    {
      name: "Herb Grilled Salmon",
      desc: "Lemon butter glaze.",
      price: 1200,
      img: "https://images.unsplash.com/photo-1551218808-94e220e084d2",
    },
    {
      name: "Lamb Chops",
      desc: "Charred edges, pepper jus.",
      price: 1380,
      img: "https://images.unsplash.com/photo-1558030006-450675393462",
      popular: true,
    },
    {
      name: "Chicken Alfredo Pasta",
      desc: "Cream sauce, parmesan.",
      price: 780,
      img: "https://iwashyoudry.com/wp-content/uploads/2022/08/Chicken-Alfredo-Low-Res-21-667x1000.jpg",
    },
    {
      name: "Veg Risotto",
      desc: "Wild mushroom reduction.",
      price: 690,
      img: "https://cdn77-s3.lazycatkitchen.com/wp-content/uploads/2019/11/vegan-mushroom-risotto-close.jpg",
      veg: true,
    },
    {
      name: "BBQ Chicken Pizza",
      desc: "Smoked BBQ base.",
      price: 820,
      img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65",
    },
  ],
};

const drinkMenu = {
  Cocktails: [
    {
      name: "Smoked Old Fashioned",
      desc: "Oak-aged bourbon.",
      price: 750,
      img: "https://dailyappetite.com/wp-content/uploads/2023/02/Bourbon-Old-Fashioned.jpg",
      popular: true,
    },
    {
      name: "Obsidian Martini",
      desc: "Vodka, vermouth.",
      price: 680,
      img: "https://images.unsplash.com/photo-1572119865084-43c285814d63",
      chef: true,
      pairWith: "Smoked Chicken Skewers"
    },
    {
      name: "Whiskey Sour",
      desc: "Classic citrus blend.",
      price: 620,
      img: "https://as1.ftcdn.net/jpg/05/59/83/86/1000_F_559838660_n2bP5f5lrzNdx4f0NLuZpU1vwP7mosWW.webp",
    },
    {
      name: "Negroni",
      desc: "Gin, Campari, vermouth.",
      price: 700,
      img: "https://www.elmbar.com/wp-content/uploads/sites/9/2024/05/negroni-1024x1024.jpg",
    },
    {
      name: "Cosmopolitan",
      desc: "Vodka, cranberry.",
      price: 640,
      img: "https://toriavey.com/images/2011/03/The-Kosher-Cosmo-1-1200x900.jpeg",
      offer: true,
    },
  ],
};

/* ---------------- COMPONENT ---------------- */

function HeroBackground() {
  const { scrollY } = useScroll();

  const scaleRaw = useTransform(scrollY, [0, 600], [1, 1.25]);
  const scale = useSpring(scaleRaw, { stiffness: 80, damping: 20 });

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 80, damping: 20 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 80, damping: 20 });

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;

    const x = e.clientX - innerWidth / 2;
    const y = e.clientY - innerHeight / 2;

    rotateXRaw.set(-(y / innerHeight) * 6);
    rotateYRaw.set((x / innerWidth) * 6);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };


  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        scale,
        rotateX,
        rotateY,
        transformPerspective: 1200
      }}
      className="absolute inset-0 flex items-center justify-center z-0"
    >
      <div className="absolute w-[900px] h-[500px] bg-accent/20 blur-[160px] rounded-full"></div>

      <img
        src={heroDish}
        alt="Premium Dish"
        className="w-[750px] opacity-90 drop-shadow-[0_100px_140px_rgba(0,0,0,0.95)]"
      />
    </motion.div>
  );
}








export default function Menu() {
  const [type, setType] = useState("Food");
  const [category, setCategory] = useState("Starters");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("None");

  const menuData = type === "Food" ? foodMenu : drinkMenu;
  const categories = Object.keys(menuData);

  let items = menuData[category];

  // SEARCH
  if (search) {
    items = items.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  // FILTERS
  if (filter === "Popular") items = items.filter(i => i.popular);
  if (filter === "Veg") items = items.filter(i => i.veg);
  if (filter === "Offers") items = items.filter(i => i.offer);

  // SORTING
  if (sort === "Low") items = [...items].sort((a, b) => a.price - b.price);
  if (sort === "High") items = [...items].sort((a, b) => b.price - a.price);

  return (
    <>
{/* HERO WITH FAKE 3D BACKGROUND */}
<section className="relative h-[85vh] bg-black overflow-hidden flex items-center justify-center">

  <HeroBackground />

  {/* DARK OVERLAY FOR READABILITY */}
  <div className="absolute inset-0 bg-black/60 z-10 pointer-events-none"></div>


  {/* TEXT */}
  <div className="relative z-20 text-center px-6 max-w-4xl">
    <motion.h1
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-6xl md:text-7xl font-semibold text-accent mb-6"
    >
      Crafted. Curated. Elevated.
    </motion.h1>

    <p className="text-gray-300 text-lg leading-relaxed">
      A refined collection of signature dishes and handcrafted cocktails —
      designed to transform every evening into an experience.
    </p>
  </div>

</section>



      {/* CHEF SIGNATURE PICKS */}
        <section className="py-20 bg-[#0c0c0f] border-y border-accent/20">
        <div className="max-w-6xl mx-auto px-6">

            <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl text-accent text-center mb-12"
            >
            Chef’s Signature Picks
            </motion.h2>

            <div className="grid grid-cols-1 
            sm:grid-cols-2 
            lg:grid-cols-3 
            gap-8
            ">

            {[...Object.values(foodMenu).flat(), ...Object.values(drinkMenu).flat()]
                .filter(item => item.chef)
                .slice(0, 3)
                .map((item, index) => (
                <motion.div
                    key={index}
                    whileHover={{ scale: 1.03 }}
                    className="relative bg-[#111] p-6 rounded-2xl border border-accent/20"
                >

                    <img
                    src={`${item.img}?auto=format&fit=crop&w=600&q=80`}
                    alt={item.name}
                    className="rounded-xl mb-5 h-52 w-full object-cover"
                    />

                    <h3 className="text-xl text-white mb-2">
                    {item.name}
                    </h3>

                    <p className="text-gray-400 text-sm mb-4">
                    {item.desc}
                    </p>

                    <div className="flex justify-between items-center">
                    <span className="text-accent font-semibold">
                        ₹{item.price}
                    </span>

                    <span className="text-xs text-gray-500">
                        Pairs well with: {item.pairWith}
                    </span>
                    </div>

                    <div className="absolute top-4 right-4 bg-accent text-black text-xs px-3 py-1 rounded-full">
                    Chef Recommended
                    </div>

                </motion.div>
                ))}

            </div>

        </div>

        </section>

      {/* SEARCH + FILTERS */}
        <section className="py-12 px-6 bg-black">
        <div className="max-w-7xl mx-auto space-y-8">

            {/* SEARCH BAR */}
            <div className="relative">
            <input
                type="text"
                placeholder="Search dishes or drinks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#111] text-white 
                        px-6 py-4 
                        rounded-xl 
                        border border-gray-800 
                        focus:border-accent 
                        outline-none transition"
            />
            </div>

            {/* FILTER + SORT ROW */}
        <div className="flex flex-col 
                        md:flex-row 
                        md:justify-between 
                        md:items-center 
                        gap-6">

        {/* FILTERS */}
        <div className="flex flex-wrap gap-3">
            {["All", "Popular", "Veg", "Offers"].map((f) => (
            <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 text-sm sm:text-base rounded-full transition ${
                filter === f
                    ? "bg-accent text-black"
                    : "bg-[#111] text-gray-300"
                }`}
            >
                {f}
            </button>
            ))}
        </div>

        {/* SORT */}
        <div className="w-full md:w-auto">
            <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full md:w-[220px] 
                        bg-[#111] border border-gray-800 
                        px-5 py-3 rounded-xl 
                        text-white text-sm sm:text-base 
                        focus:border-accent outline-none"
            >
            <option value="default">Sort By</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
            <option value="name">Name A-Z</option>
            </select>
        </div>

        </div>


        </div>
        </section>



      {/* TYPE TOGGLE */}
      <section className="pb-6 pt-12 bg-black text-center">
        <div className="flex justify-center gap-6">
          {["Food", "Drinks"].map(t => (
            <button
              key={t}
              onClick={() => {
                setType(t);
                setCategory(Object.keys(t === "Food" ? foodMenu : drinkMenu)[0]);
              }}
              className={`px-8 py-3 rounded-full ${
                type === t
                  ? "bg-accent text-black"
                  : "border border-accent text-accent"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* CATEGORY TABS */}
      <section className="pb-12 bg-black text-center">
        <div className="flex justify-center gap-6 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-full ${
                category === cat
                  ? "bg-accent text-black"
                  : "bg-[#111] text-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* MENU LIST */}
      <section className="pb-32 px-6 bg-black">
        <div className="max-w-6xl mx-auto space-y-10">

          <AnimatePresence mode="wait">
            <motion.div
              key={category + type}
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -80, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              {items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-6 border-b border-gray-800 pb-6"
                >
                  <img
                    src={`${item.img}?auto=format&fit=crop&w=400&q=80`}
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-xl"
                  />

                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl text-white">
                        {item.name}
                      </h3>
                      <span className="text-accent font-semibold">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mt-1">
                      {item.desc}
                    </p>
                {item.popular && (
                    <span className="text-xs bg-accent/20 text-accent px-3 py-1 rounded-full animate-pulse">
                    Popular Tonight
                    </span>
                )}
                {item.offer && (
                <div className="mt-2 text-xs text-amber-400">
                    Limited Time Offer
                </div>
                )}

                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

        </div>
      </section>
      <Footer />
    </>
  );
}

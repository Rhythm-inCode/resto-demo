import { motion } from "framer-motion";
import Footer from "../components/layout/Footer";
import food1 from "../assets/gallery/food-1.png";
import food2 from "../assets/gallery/food-2.png";
import drink1 from "../assets/gallery/drink-1.png";
import crowd1 from "../assets/gallery/crowd-1.png";
import interior1 from "../assets/gallery/interior-1.png";
import dj1 from "../assets/gallery/dj-1.png";
import vibe1 from "../assets/gallery/vibe-1.png";
import wine1 from "../assets/gallery/wine-1.png";
import celebration1 from "../assets/gallery/celebration-1.png";
import corner1 from "../assets/gallery/corner-1.png";


export default function Gallery() {
  return (
    <>
      {/* HERO */}
<section className="relative pt-40 pb-28 bg-black text-center overflow-hidden">

  {/* Soft glow background */}
  <div className="absolute w-[800px] h-[400px] bg-accent/10 blur-[140px] rounded-full left-1/2 -translate-x-1/2 top-20"></div>

  {/* Background giant word */}
  <div className="absolute text-[14rem] font-serif text-white/5 left-1/2 -translate-x-1/2 top-10 select-none">
    GALLERY
  </div>

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="relative z-10"
  >
    <h1 className="text-7xl md:text-8xl font-serif text-white tracking-tight">
      After <span className="text-accent">Dark</span>
    </h1>

    <div className="w-24 h-[2px] bg-accent mx-auto my-8"></div>

    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
      Food. Atmosphere. Crowd. Energy.  
      A visual narrative of nights elevated beyond the ordinary.
    </p>
  </motion.div>

</section>


<section className="relative bg-black pb-[200px] overflow-hidden">

    <div className="absolute inset-0 bg-[url('/grain.png')] opacity-[0.03] pointer-events-none"></div>

  {/* Large faded background typography */}
  <div className="absolute text-[18rem] font-serif text-white/4 left-[-200px] top-[-50px] rotate-[-8deg] select-none">
    AFTER
  </div>

  <div className="absolute text-[22rem] font-serif text-white/3 right-[-250px] top-[400px] rotate-[6deg] select-none">
    DARK
  </div>

  <div className="absolute text-[14rem] tracking-[1rem] font-light text-white/4 left-[15%] top-[1200px] rotate-90 select-none">
    EXPERIENCE
  </div>

  <div className="relative max-w-7xl mx-auto px-6">

    {/* ROW 1 */}
    <div className="relative mt-40 flex justify-between items-start mb-32">

      <motion.img
        src={food1}
        className="w-[32%] rounded-2xl shadow-2xl rotate-[-3deg]"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}

      />

      <motion.img
        src={drink1}
        className="w-[32%] rounded-2xl shadow-2xl rotate-[2deg]"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}

      />

      <motion.img
        src={interior1}
        className="w-[43%] rounded-2xl shadow-2xl rotate-[-2deg]"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}

      />

    </div>

    {/* ROW 2 */}
    <div className="relative flex justify-between items-start mb-40">

      <motion.img
        src={food2}
        className="w-[40%] rounded-2xl shadow-2xl rotate-[3deg]"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}

      />

      <motion.img
        src={crowd1}
        className="w-[35%] rounded-2xl shadow-2xl rotate-[-4deg] mt-20"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}

      />

      <motion.img
        src={dj1}
        className="w-[20%] rounded-2xl shadow-2xl rotate-[1deg] mt-10"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}

      />

    </div>

    {/* ROW 3 */}
    <div className="relative flex justify-between items-start mb-40">

      <motion.img
        src={vibe1}
        className="w-[30%] rounded-2xl shadow-2xl rotate-[-2deg]"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}

      />

      <motion.img
        src={wine1}
        className="w-[45%] rounded-2xl shadow-2xl rotate-[2deg]"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}

      />

      <motion.img
        src={celebration1}
        className="w-[20%] rounded-2xl shadow-2xl rotate-[-3deg] mt-16"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}

      />

    </div>

    {/* Minimal Magazine Text */}
    <div className="max-w-3xl mx-auto text-center mt-24">
      <h3 className="text-4xl text-accent mb-6">
        Crafted plates. Curated energy. Elevated nights.
      </h3>
      <p className="text-gray-400">
        Food. Atmosphere. Crowd. Entertainment.
        A space designed not just to dine —
        but to linger.
      </p>
    </div>

  </div>
</section>


      <Footer />
    </>
  );
}

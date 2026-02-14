import { motion } from "framer-motion";
import Footer from "../components/layout/Footer";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";


export default function Contact() {
    const location = useLocation();

    useEffect(() => {
    if (location.hash) {
        const element = document.querySelector(location.hash);
        if (element) {
        setTimeout(() => {
            element.scrollIntoView({ behavior: "smooth" });
        }, 100); // slight delay ensures page renders
        }
    }
    }, [location]);

  return (
    <>
      {/* HERO */}
        <section className="relative pt-40 pb-32 bg-black text-center overflow-hidden">

        {/* Glow for nightlife energy */}
        <div className="absolute w-[800px] h-[400px] bg-accent/15 blur-[150px] rounded-full left-1/2 -translate-x-1/2 top-10"></div>

        {/* Huge faded typography (fine dining drama) */}
        <div className="absolute text-[14rem] font-serif text-white/5 left-1/2 -translate-x-1/2 top-20 select-none">
            RESERVE
        </div>

        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
        >
            <h1 className="text-7xl md:text-8xl font-serif text-white tracking-tight">
            Reserve <span className="text-accent">Your Night</span>
            </h1>

            <div className="w-24 h-[2px] bg-accent mx-auto my-8"></div>

            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            From intimate dinners to vibrant celebrations —
            your table awaits.
            </p>
        </motion.div>

        </section>



      {/* CONTACT + FORM */}
      <section className="bg-black pb-40 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20">

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-[#111] p-12 rounded-2xl border border-accent/20"
          >
            <h2 className="text-3xl text-accent mb-8">
              Book a Table
            </h2>

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-black border border-gray-800 px-6 py-4 rounded-xl text-white focus:border-accent outline-none transition"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-black border border-gray-800 px-6 py-4 rounded-xl text-white focus:border-accent outline-none transition"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full bg-black border border-gray-800 px-6 py-4 rounded-xl text-white focus:border-accent outline-none transition"
              />

              <div className="grid grid-cols-2 gap-6">
                <input
                  type="date"
                  className="bg-black border border-gray-800 px-6 py-4 rounded-xl text-white focus:border-accent outline-none transition"
                />

                <input
                  type="time"
                  className="bg-black border border-gray-800 px-6 py-4 rounded-xl text-white focus:border-accent outline-none transition"
                />
              </div>

              <textarea
                placeholder="Special Requests"
                rows="4"
                className="w-full bg-black border border-gray-800 px-6 py-4 rounded-xl text-white focus:border-accent outline-none transition"
              ></textarea>

                <button
                type="submit"
                className="w-full bg-accent text-black py-4 rounded-xl font-semibold transition duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,215,0,0.6)]"
                >
                Reserve Now
                </button>


            </form>
          </motion.div>

          {/* CONTACT DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >

            <h2 className="text-3xl text-white mb-10">
              Visit Us
            </h2>

            <div className="space-y-8 text-gray-400">

              <div>
                <h4 className="text-accent mb-2">Address</h4>
                <p>123 Premium Street, City Center</p>
              </div>

              <div>
                <h4 className="text-accent mb-2">Contact</h4>
                <p>+91 98765 43210</p>
                <p>reservations@afterdark.com</p>
              </div>

              <div>
                <h4 className="text-accent mb-2">Opening Hours</h4>
                <p>Mon – Thu: 5:00 PM – 12:00 AM</p>
                <p>Fri – Sun: 5:00 PM – 2:00 AM</p>
              </div>

            </div>

          </motion.div>

        </div>
      </section>



        {/* MAP */}
        <section id="map-section" className="bg-black pb-32 px-6">
        <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-2xl">
            <iframe
            title="map"
            src="https://www.google.com/maps?q=Connaught+Place+New+Delhi&output=embed"
            width="100%"
            height="450"
            allowFullScreen=""
            loading="lazy"
            style={{ border: 0 }}
            ></iframe>
        </div>
        </section>


      <Footer />
    </>
  );
}

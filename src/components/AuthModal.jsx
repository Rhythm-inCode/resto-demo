import { motion, AnimatePresence } from "framer-motion";

export default function AuthModal({ show, setShow }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
        <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-[#111] 
                    w-[90%] 
                    sm:w-[420px] 
                    md:w-[480px] 
                    max-h-[90vh] 
                    overflow-y-auto
                    p-6 sm:p-10 md:p-12 
                    rounded-2xl 
                    border border-accent/30 
                    relative"
        >

            <button
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            <h2 className="text-3xl text-accent mb-8 text-center">
              Welcome Back
            </h2>

            <div className="space-y-5">
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-black border border-gray-800 px-4 sm:px-6 
           py-3 sm:py-4  rounded-xl text-white focus:border-accent outline-none"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full bg-black border border-gray-800 px-4 sm:px-6 
           py-3 sm:py-4  rounded-xl text-white focus:border-accent outline-none"
              />

              <button className="w-full bg-accent text-black sm:px-6 
           py-3 sm:py-4  rounded-xl font-semibold hover:opacity-90 transition">
                Login
              </button>

              <p className="text-center text-gray-400 text-sm">
                Don’t have an account?{" "}
                <span className="text-accent cursor-pointer">
                  Sign up
                </span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

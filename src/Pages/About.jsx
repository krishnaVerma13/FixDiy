import React from "react";
import { motion } from "framer-motion";
import WorkInProgress from "../Components/Work_in_progress/WorkInProgress";

function About() {  
    return (
        <div>
             <div className="px-6 py-12 max-w-5xl mx-auto text-black">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-5xl font-extrabold text-center mb-8 text-black"
      >
        Welcome to <span className="text-orange-600">FIX DIY</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg leading-relaxed mb-8 text-gray-700"
      >
        Your trusted platform for solving home-related issues with ease! Whether it's a plumbing problem,
        carpentry work, electrical fixes, or house cleaning—<span className="font-semibold">we’ve got you covered</span>.
        Our mission is simple: empower you with tools, resources, and professionals to make your home safe and cozy.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="space-y-6"
      >
        <section className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-2 text-orange-600">What We Offer</h2>
          <p className="text-gray-700">
            Step-by-step DIY guides, tutorials, access to tools, nearby store info, and booking services for
            trusted professionals—all in one place.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-2 text-orange-600">Opportunities for Pros</h2>
          <p className="text-gray-700">
            Skilled professionals—plumbers, carpenters, electricians, and cleaners—can register and get connected
            with users who need their expertise.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-2 text-orange-600">Our Belief</h2>
          <p className="text-gray-700">
            Everyone should feel confident to tackle home projects, big or small. Whether you're into DIY or prefer
            hiring help, <span className="font-semibold">FIX DIY</span> is your home project buddy.
          </p>
        </section>

        <section className="bg-gradient-to-r from-purple-200 via-pink-100 to-yellow-200 rounded-2xl p-6 shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-black">Our Values</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-800">
            <li><span className="font-semibold">Expertise:</span> Trusted professionals and reliable DIY resources.</li>
            <li><span className="font-semibold">Convenience:</span> A simple platform for home repairs and improvements.</li>
            <li><span className="font-semibold">Community:</span> Bridging homeowners and skilled professionals.</li>
          </ul>
        </section>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-10"
        >
          <p className="text-lg font-medium text-gray-700">
            Thank you for choosing <span className="text-orange-600 font-bold">FIX DIY</span> — we're here to help
            make your home better, one solution at a time.
          </p>
        </motion.div>
      </motion.div>
    </div>
        </div>
    )
}               

export default About;
import React from "react";
import { useNavigate } from "react-router-dom";

import user2 from "../assets/UserImg/user2.JPG";
import user3 from "../assets/UserImg/user3.JPG";
import user4 from "../assets/UserImg/user4.JPG";
import user5 from "../assets/UserImg/user5.JPG";
import mark from "../assets/UserImg/mark.png"
import star from "../assets/UserImg/stars.png";
import demo1 from "../assets/HomeImg/demo01.jpg";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import pumb from "../assets/HomeImg/plumbingfront.webp"
import elect from "../assets/HomeImg/electricianfront.webp"
import carp from "../assets/HomeImg/carpenterfront.webp"
import house from "../assets/HomeImg/housecleaningfront.webp"
import mbanner from "../assets/Mainbanner.jpg"
function Home() {

    const navigate = useNavigate();

    const texts = [
        "Fix a Tap",
        "Install a tubelight, bulb, ceiling light.",
        "Stubborn spots on Carpet.",
        "Tightening Loose Joints in Furniture"
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
        }, 7000);

        return () => clearInterval(interval);
    }, [texts.length]);

    return (<div className="bg-gray-100 h-full pb-10">
        {/* Top banner */}
        <div className="w-full h-[50vh] md:h-[70vh] relative bg-[#A5A7A4] flex items-center justify-center overflow-hidden">
  {/* Blurred Background Image */}
  <img
    src={mbanner}
    className="w-full h-full object-cover blur-[3px]"
    alt="Banner Background"
  />

  {/* Overlay background div */}
  <div className="bg-orange-200 w-full h-[300px] md:h-[400px] opacity-30 absolute bottom-10 md:bottom-28"></div>

  {/* Text Content */}
  <div className="absolute text-center text-white space-y-3 md:space-y-5 px-2">
    <p className="text-5xl md:text-7xl lg:text-9xl text-black font-semibold tracking-widest hover:cursor-default">
      FIX DIY
    </p>
    <p
      className="hover:cursor-default text-black font-bold text-xl md:text-2xl lg:text-3xl absolute top-16 md:top-28 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
      style={{ wordSpacing: "0.6rem", letterSpacing: "0.6rem" }}
    >
      Revolutionizing Home Repair
    </p>
  </div>
</div>


        <div className="mx-5 my-20 ">

            <div className="flex justify-center mt-32">
                <p className="text-4xl font-serif font-bold">What Are You Looking For ?</p>
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4  justify-between my-20">
                <div className=" w-60 h-60 rounded-xl flex items-center justify-center cursor-pointer relative overflow-hidden"
                    onClick={() => { navigate('/plumbing') }}>
                    {/* Background Image with Blur */}
                    <div className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url(${pumb})`,
                            filter: 'blur(2px)', // Apply blur effect
                        }}
                    ></div>

                    {/* Overlay to darken the background and make text stand out */}
                    <div
                        className="absolute inset-0 bg-black bg-opacity-20" // Semi-transparent overlay
                    ></div>

                    {/* Text */}
                    <p className="text-white text-3xl relative z-10 font-bold">Plumber</p>
                </div>

                <div className=" w-60 h-60 rounded-xl flex items-center justify-center cursor-pointer relative overflow-hidden"
                    onClick={() => { navigate('/electrician') }}>
                    {/* Background Image with Blur */}
                    <div className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url(${elect})`,
                            filter: 'blur(2px)', // Apply blur effect
                        }}
                    ></div>

                    {/* Overlay to darken the background and make text stand out */}
                    <div
                        className="absolute inset-0 bg-black bg-opacity-20" // Semi-transparent overlay
                    ></div>

                    {/* Text */}
                    <p className="text-white text-3xl relative z-10 font-bold">Electrician</p>
                </div>

                <div className=" w-60 h-60 rounded-xl flex items-center justify-center cursor-pointer relative overflow-hidden"
                    onClick={() => { navigate('/carpenting') }}>
                    {/* Background Image with Blur */}
                    <div className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url(${carp})`,
                            filter: 'blur(2px)', // Apply blur effect
                        }}
                    ></div>

                    {/* Overlay to darken the background and make text stand out */}
                    <div
                        className="absolute inset-0 bg-black bg-opacity-20" // Semi-transparent overlay
                    ></div>

                    {/* Text */}
                    <p className="text-white text-3xl relative z-10 font-bold">Carpenter</p>
                </div>

                <div className=" w-60 h-60 rounded-xl flex items-center justify-center cursor-pointer relative overflow-hidden"
                    onClick={() => { navigate('/housecleaning') }}>
                    {/* Background Image with Blur */}
                    <div className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url(${house})`,
                            filter: 'blur(2px)', // Apply blur effect
                        }}
                    ></div>

                    {/* Overlay to darken the background and make text stand out */}
                    <div
                        className="absolute inset-0 bg-black bg-opacity-20" // Semi-transparent overlay
                    ></div>

                    {/* Text */}
                    <p className="text-white text-3xl relative z-10 font-bold">House Cleaning</p>
                </div>

            </div>




            {/* FAQ */}
            <div className="flex justify-center mt-40">
                <p className="text-5xl font-serif font-semibold">Frequently Asked Problems </p>
            </div>
            <div className="grid grid-cols-2 bg-[#EFF3F4] w-full my-16 rounded-3xl p-5">
                <div>
                    <img src={demo1} className="w-full" />
                </div>

                <div className="flex justify-center items-center " >
                    <div className="grid grid-rows-2  w-full h-2/4">
                        <div className="flex justify-center text-4xl mt-10 p-3  ">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentIndex}
                                    initial={{ x: "5%" }}
                                    animate={{ x: 0 }}
                                    exit={{ x: "-0%" }}
                                    transition={{ duration: 0.1 }}
                                    className="absolute"
                                >
                                    {texts[currentIndex]}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        <div className="flex justify-center mt-10 items-end h-2/3">
                            <button className= " bg-black  text-slate-200 px-10 py-2 rounded-full " >Explore Now</button>
                        </div>

                    </div>  
                </div>
            </div>

            <div className="flex justify-center mt-32">
                <p className="text-6xl font-serif font-bold text-center">Happy costomers !!</p>
            </div>

            {/* Reviews */}
            <div className="my-20 px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 place-items-center">
                {[user4, user3, user2, user5].map((userImg, index) => (
                    <div key={index} className="w-60 h-72 rounded-lg border border-gray-300 shadow-xl p-3 flex flex-col justify-between">
                        <div className="flex justify-center">
                            <img src={userImg} alt={`user${index}`} className="w-32 h-32 rounded-full mt-2" />
                        </div>
                        <p className="text-center text-xs mt-2 px-1">
                            {index === 0 && `"FIXDIY saved me a ton of money! I followed their easy step-by-step guide to fix my leaky faucet, and it actually worked! Super helpful."`}
                            {index === 1 && `"I never thought I'd be fixing things around the house, but thanks to FIXDIY, I actually look forward to DIY now!"`}
                            {index >= 2 && `"What a lifesaver! I repaired my broken cabinet hinge with tools I already had at home. FIXDIY rocks!"`}
                        </p>
                        <div className="flex justify-center mt-2">
                            <img src={star} alt="star rating" className="w-1/2" />
                        </div>
                        <p className="text-end text-sm font-semibold mt-2">
                            {index === 0 ? "- Maya V" : index === 1 ? "- Shrey M" : "- Shubhi B"}
                        </p>
                    </div>
                ))}
            </div>

        </div>
    </div>
    )
}

export default Home;
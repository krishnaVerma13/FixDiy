import React from "react";
import { useNavigate } from "react-router-dom";
import reviewImg from "../assets/UserImg/user1.JPG";
import mark from "../assets/UserImg/mark.png"
import star from "../assets/UserImg/stars.png";
import demo1 from "../assets/HomeImg/demo01.jpg";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import pumb from "../assets/HomeImg/plumbingfront.webp"
import elect from "../assets/HomeImg/electricianfront.webp"
import carp from "../assets/HomeImg/carpenterfront.webp"
import house from "../assets/HomeImg/housecleaningfront.webp"
function Home () {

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

    return (<>
        {/* Top banner */}
        <div className="w-full h-96 bg-[#6E260E] flex items-center justify-center">
            <p className="text-[#EADDCA] text-5xl font-bold " >FIX DIY</p>
        </div>

        <div className="mx-5 my-20 ">

            <div className="flex justify-center my-10">
                <p className="text-4xl font-semibold">What Are You Looking For ?</p>
            </div>

            <div className="w-full flex justify-between my-20">
                <div className=" w-60 h-60 rounded-xl flex items-center justify-center cursor-pointer relative overflow-hidden"
                    onClick={() => { navigate('/plumbing') }}>
                    {/* Background Image with Blur */}
                    <div className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${pumb})`,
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
                        style={{ backgroundImage: `url(${elect})`,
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
                        style={{ backgroundImage: `url(${carp})`,
                            filter: 'blur(2px)', // Apply blur effect
                        }}
                    ></div>

                    {/* Overlay to darken the background and make text stand out */}
                    <div
                        className="absolute inset-0 bg-black bg-opacity-20" // Semi-transparent overlay
                    ></div>

                    {/* Text */}
                    <p className="text-white text-3xl relative z-10 font-bold">Carpentern</p>
                </div>
                
                <div className=" w-60 h-60 rounded-xl flex items-center justify-center cursor-pointer relative overflow-hidden"
                    onClick={() => { navigate('/housecleaning') }}>
                    {/* Background Image with Blur */}
                    <div className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${house})`,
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
            <div className="flex justify-center mt-32">
                <p className="text-4xl font-semibold">Frequently Aksed Question </p>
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
                                    transition={{ duration: 0.9 }}
                                    className="absolute"
                                >
                                    {texts[currentIndex]}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        <div className="flex justify-center mt-10 items-end h-2/3">
                            <button className=" bg-black  text-slate-200 px-10 py-2 rounded-full " >Explore Now</button>
                        </div>

                    </div>
                </div>
            </div>


            {/* Reviews */}
            <div className="my-32 flex justify-center space-x-20 ">

                <div className="w-60 h-72 rounded-lg border border-gray-300 shadow-xl p-2 ">
                    <div className="flex justify-center ">
                        <img src={reviewImg} alt="" className="w-32 h-32 rounded-full mt-3" />
                    </div>
                    <div className="p-2 ">
                        <p className="text-center text-xs">"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae justo fringilla condimentum."</p>
                    </div>
                    <div className="flex justify-center">
                        <img src={star} className="w-1/2 items-center" />
                    </div>

                    <div className="mt-2" >
                        <p className="text-end text-sm font-semibold">- kashish N.</p>
                    </div>
                </div>

                <div className="w-60 h-72 rounded-lg border border-gray-300 shadow-xl p-2 ">
                    <div className="flex justify-center ">
                        <img src={reviewImg} alt="" className="w-32 h-32 rounded-full mt-3" />
                    </div>
                    <div className="p-2 ">
                        <p className="text-center text-xs">"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae justo fringilla condimentum."</p>
                    </div>
                    <div className="flex justify-center">
                        <img src={star} className="w-1/2 items-center" />
                    </div>

                    <div className="mt-2" >
                        <p className="text-end text-sm font-semibold">- kashish N.</p>
                    </div>
                </div>

                <div className="w-60 h-72 rounded-lg border border-gray-300 shadow-xl p-2 ">
                    <div className="flex justify-center ">
                        <img src={reviewImg} alt="" className="w-32 h-32 rounded-full mt-3" />
                    </div>
                    <div className="p-2 ">
                        <p className="text-center text-xs">"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae justo fringilla condimentum."</p>
                    </div>
                    <div className="flex justify-center">
                        <img src={star} className="w-1/2 items-center" />
                    </div>

                    <div className="mt-2" >
                        <p className="text-end text-sm font-semibold">- kashish N.</p>
                    </div>
                </div>

            </div>

        </div>
    </>
    )
}

export default Home;
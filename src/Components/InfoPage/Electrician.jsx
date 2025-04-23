import React from "react";
import tap from "../../assets/HomeImg/Plumber/fixatap.webp"
import shower from "../../assets/HomeImg/Plumber/cloggedshowerhead.webp"
import sink from "../../assets/HomeImg/Plumber/Cloggedsink.webp"
import sinkpipe from "../../assets/HomeImg/Plumber/changesinkpipe.webp"
import slow from "../../assets/HomeImg/Plumber/SlowDrainage.webp"
import celinglight from"../../assets/HomeImg/electrician/fixingtubelight.webp"
import fan from "../../assets/HomeImg/electrician/faninstallation.webp"
import setup from "../../assets/HomeImg/electrician/setupboxinstallation.webp"
import pump from "../../assets/HomeImg/electrician/coolerpump.webp"
import fancon from "../../assets/HomeImg/electrician/fancondenser.webp"
import { useNavigate } from "react-router-dom";

function Electrician() {    
    const navigate = useNavigate()
       return (
           <div className="mx-10 mb-10">
               <div className="flex justify-center items-center ">
                   <p className="text-5xl font-bold mt-5 ">ELECTRICIAN</p>
               </div>
   
               <div className="space-y-10">
                   {/* Leak tap */}
                   <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100" >
                       <div className="flex justify-start ">
                           <div className="space-y-14  px-5 py-10" >
                               <div>
                                   <p className="text-4xl font-semibold">1. Install a ceiling light, tube-light or bulb</p>
                               </div>
                               <div className="w-full flex justify-center  space-x-10">
                                   <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                   <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/ceilinglight") }}>Fix it Yourself </button>
                               </div>
                           </div>
                       </div>
                       <div className="w-full px-5  flex justify-end items-center">
                           <img src={celinglight} className="w-1/2 h-52 rounded-lg" />
                       </div>
                   </div>
   
                   {/* Clogged shower Head  */}
                   <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                       <div className=" flex justify-start  ">
                           <div className="w-full space-y-14  px-5 py-10" >
                               <div>
                                   <p className="text-4xl font-semibold">2. Install a fan </p>
                               </div>
                               <div className="w-full flex justify-center space-x-10">
                                   <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                   <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/faninstall") }}>Fix it Yourself </button>
                               </div>
                           </div>
                       </div>
                       <div className="w-full px-5  flex justify-end items-center">
                           <img src={fan} className="w-1/2 h-52 rounded-lg" />
                       </div>
                   </div>
                   {/*Clogged Sink  */}
                   <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                       <div className=" flex justify-start  ">
                           <div className="w-full space-y-14  px-5 py-10" >
                               <div>
                                   <p className="text-4xl font-semibold">3. SETUP BOX INSTALLATION </p>
                               </div>
                               <div className="w-full flex justify-center space-x-10">
                                   <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => { window.scrollTo(0,0) , navigate("/appointment") }}>Book an appointment</button>
                                   <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/setupbox") }}>Fix it Yourself </button>
                               </div>
                           </div>
                       </div>
                       <div className="w-full px-5  flex justify-end items-center">
                           <img src={setup} className="w-1/2 h-52 rounded-lg" />
                       </div>
                   </div>
   
                   {/*Change sink pipes  */}
                   <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                       <div className=" flex justify-start  ">
                           <div className="w-full space-y-14  px-5 py-10" >
                               <div>
                                   <p className="text-4xl font-semibold">4. Changing cooler’s water pump </p>
                               </div>
                               <div className="w-full flex justify-center space-x-10">
                                   <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                   <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/waterpump") }}>Fix it Yourself </button>
                               </div>
                           </div>
                       </div>
                       <div className="w-full px-5  flex justify-end items-center">
                           <img src={pump} className="w-1/2 h-52 rounded-lg" />
                       </div>
                   </div>
                   {/*Slow Drainage  */}
                   <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                       <div className=" flex justify-start  ">
                           <div className="w-full space-y-14  px-5 py-10" >
                               <div>
                                   <p className="text-4xl font-semibold">5. Changing a fan’s condenser (Capacitor) </p>
                               </div>
                               <div className="w-full flex justify-center space-x-10">
                                   <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => { window.scrollTo(0,0) , navigate("/appointment") }}>Book an appointment</button>
                                   <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/funcondenser") }}>Fix it Yourself </button>
                               </div>
                           </div>
                       </div>
                       <div className="w-full px-5  flex justify-end items-center">
                           <img src={fancon} className="w-1/2 h-52 rounded-lg" />
                       </div>
                   </div>
               </div>
           </div>
       )
}
export default Electrician; 
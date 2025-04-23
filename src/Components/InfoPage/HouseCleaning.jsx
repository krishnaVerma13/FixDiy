import React from "react";
import tap from "../../assets/HomeImg/Plumber/fixatap.webp"
import shower from "../../assets/HomeImg/Plumber/cloggedshowerhead.webp"
import sink from "../../assets/HomeImg/Plumber/Cloggedsink.webp"
import sinkpipe from "../../assets/HomeImg/Plumber/changesinkpipe.webp"
import slow from "../../assets/HomeImg/Plumber/SlowDrainage.webp"
import stu from "../../assets/HomeImg/house-cleaning/stubbornspts.webp"
import stain from "../../assets/HomeImg/house-cleaning/waterstains.webp"
import hair from "../../assets/HomeImg/house-cleaning/pethair.webp"
import term from "../../assets/HomeImg/house-cleaning/termits.webp"
import { useNavigate } from "react-router-dom";

function HouseCleaning() {
    const navigate = useNavigate() 
    return (
        <div className="mx-10 mb-10">
            <div className="flex justify-center items-center ">
                <p className="text-5xl font-bold mt-5 ">HOUSE CLEANING</p>
            </div>

            <div className="space-y-10">
                {/* Leak tap */}
                <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20">
                    <div className="flex justify-start ">
                        <div className="space-y-14  px-5 py-10" >
                            <div>
                                <p className="text-4xl font-semibold">1. stubborn spots on carpet</p>
                            </div>
                            <div className="w-full flex justify-center  space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/sport") }}>Fix it Yourself </button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-5  flex justify-end items-center">
                        <img src={stu} className="w-1/2 h-52 rounded-lg" />
                    </div>
                </div>

                {/* Clogged shower Head  */}
                <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                    <div className=" flex justify-start  ">
                        <div className="w-full space-y-14  px-5 py-10" >
                            <div>
                                <p className="text-4xl font-semibold">2. Laundry </p>
                            </div>
                            <div className="w-full flex justify-center space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/laundry") }}>Fix it Yourself </button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-5  flex justify-end items-center">
                        <img src={shower} className="w-1/2 h-52 rounded-lg" />
                    </div>
                </div>
                {/*Clogged Sink  */}
                <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                    <div className=" flex justify-start  ">
                        <div className="w-full space-y-14  px-5 py-10" >
                            <div>
                                <p className="text-4xl font-semibold">3. Dermits</p>
                            </div>
                            <div className="w-full flex justify-center space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => { window.scrollTo(0,0) , navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/dermits") }}>Fix it Yourself </button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-5  flex justify-end items-center">
                        <img src={term} className="w-1/2 h-52 rounded-lg" />
                    </div>
                </div>

                {/*Change sink pipes  */}
                <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                    <div className=" flex justify-start  ">
                        <div className="w-full space-y-14  px-5 py-10" >
                            <div>
                                <p className="text-4xl font-semibold">4. Hard water stains</p>
                            </div>
                            <div className="w-full flex justify-center space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => { window.scrollTo(0,0) , navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/waterstains") }}>Fix it Yourself </button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-5  flex justify-end items-center">
                        <img src={sinkpipe} className="w-1/2 h-52 rounded-lg" />
                    </div>
                </div>
                {/*Slow Drainage  */}
                <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                    <div className=" flex justify-start  ">
                        <div className="w-full space-y-14  px-5 py-10" >
                            <div>
                                <p className="text-4xl font-semibold">5. Pet hair everywhere? </p>
                            </div>
                            <div className="w-full flex justify-center space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/haireverywhere") }}>Fix it Yourself </button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-5  flex justify-end items-center">
                        <img src={hair} className="w-1/2 h-52 rounded-lg" />
                    </div>
                </div>
                <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                    <div className=" flex justify-start  ">
                        <div className="w-full space-y-14  px-5 py-10" >
                            <div>
                                <p className="text-4xl font-semibold">6. Dirty opaque windows</p>
                            </div>
                            <div className="w-full flex justify-center space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/dirtywindows") }}>Fix it Yourself </button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-5  flex justify-end items-center">
                        <img src={stain} className="w-1/2 h-52 rounded-lg" />
                    </div>
                </div>
            </div>
        </div>
    )
}
export default HouseCleaning;
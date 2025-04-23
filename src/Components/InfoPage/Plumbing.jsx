import React from "react";
import tap from "../../assets/HomeImg/Plumber/fixatap.webp"
import shower from "../../assets/HomeImg/Plumber/cloggedshowerhead.webp"
import sink from "../../assets/HomeImg/Plumber/Cloggedsink.webp"
import sinkpipe from "../../assets/HomeImg/Plumber/changesinkpipe.webp"
import slow from "../../assets/HomeImg/Plumber/SlowDrainage.webp"
import { useNavigate } from "react-router-dom";

function Plumbing() {
    const navigate = useNavigate()
    return (
        <div className="mx-10 mb-10">
            <div className="flex justify-center items-center ">
                <p className="text-5xl font-bold mt-5 ">PLUMBER</p>
            </div>

            <div className="space-y-10">
                {/* Leak tap */}
                <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100 ">
                    <div className="flex justify-start ">
                        <div className="space-y-14  px-5 py-10" >
                            <div>
                                <p className="text-4xl font-semibold">1. Fixing a Leaky or Dripping Tap</p>
                            </div>
                            <div className="w-full flex justify-center  space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/leaktap") }}>Fix it Yourself </button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-5  flex justify-end items-center">
                        <img src={tap} className="w-1/2 h-52 rounded-lg" />
                    </div>
                </div>

                {/* Clogged shower Head  */}
                <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                    <div className=" flex justify-start  ">
                        <div className="w-full space-y-14  px-5 py-10" >
                            <div>
                                <p className="text-4xl font-semibold">2. Clogged shower Head </p>
                            </div>
                            <div className="w-full flex justify-center space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/shower") }}>Fix it Yourself </button>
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
                                <p className="text-4xl font-semibold">3. Clogged Sink </p>
                            </div>
                            <div className="w-full flex justify-center space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => { window.scrollTo(0,0) , navigate("/fixit/sink") }}>Fix it Yourself </button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-5  flex justify-end items-center">
                        <img src={sink} className="w-1/2 h-52 rounded-lg" />
                    </div>
                </div>

                {/*Change sink pipes  */}
                <div className="w-full h-64 border rounded-md shadow-md grid grid-cols-2 p-5 my-20 hover:bg-slate-100">
                    <div className=" flex justify-start  ">
                        <div className="w-full space-y-14  px-5 py-10" >
                            <div>
                                <p className="text-4xl font-semibold">4. Change sink pipes </p>
                            </div>
                            <div className="w-full flex justify-center space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/sinkpipe") }}>Fix it Yourself </button>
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
                                <p className="text-4xl font-semibold">5. Slow Drainage </p>
                            </div>
                            <div className="w-full flex justify-center space-x-10">
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/appointment") }}>Book an appointment</button>
                                <button className="bg-blue-400 px-5 py-2 font-semibold text-white rounded-xl hover:bg-blue-500" onClick={() => {window.scrollTo(0,0) ,  navigate("/fixit/slowdeainage") }}>Fix it Yourself </button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-5  flex justify-end items-center">
                        <img src={slow} className="w-1/2 h-52 rounded-lg" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Plumbing;
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhone, FaLock } from 'react-icons/fa'
import bg from "../assets/logbg.jpg";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RegisterServiceProviderFetcher } from "../Features/ServiceProvider/RegisterProvider";
import { FaHouse } from "react-icons/fa6";

function ServiceProvider() { 
    const navigator = useNavigate();
    const dispatch=useDispatch()
    const [form,setForm]=useState({})
    const submit=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(form)
        dispatch(RegisterServiceProviderFetcher(form)).then((result)=>{
            // console.log(result)
            if(result.payload._id){
                alert("Registration Successful")
                navigator("/login")
                window.scrollTo(0,0)
            }
            else{
                alert("Email or Phone No. already exists")
                setForm({
                    ...form,
                    email:"",
                    phone:""
                })
            }
        })
    }
    return (
        <div className="p-20 h-screen overflow-scroll  bg-[#F8DEBB]  " style={{scrollbarWidth : "none"}}>
        <div className="w-full h-screen flex justify-center items-center bg-cover bg-center" style={{ backgroundImage: `url(${bg})` }}>
        <div className="w-full max-w-md bg-opacity-20 border-2 border-white/20 backdrop-blur-lg shadow-lg text-white rounded-xl p-8 ">
            <div className="w-full h-full flex flex-col justify-center items-center ">
                <p className="text-xl font-semibold mb-8">Sign Up</p>
                <div className="grid grid-cols-2 gap-4 mb-8 items-center">
                    <a href="/signup" >User</a>
                    {/* <p>||</p> */}
                    <a href="/serviceprovider" className="text-blue-700 font-bold text-lg">Service Provider</a>
                </div>
                
                <form className="w-full" onSubmit={handleSubmit}>
                    <div className="relative w-full mb-6">
                        <input
                            type="text"
                            placeholder="Name"
                            required
                            name="spname"
                            onChange={submit}
                            value={form.spname}
                            className="w-full h-12 bg-transparent border-2 border-white/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
                        />
                        <FaUser className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg" />
                    </div>
    
                    <div className="relative w-full mb-6">
                        <input
                            type="email"
                            placeholder="Email"
                            required
                            name="email"
                            onChange={submit}
                            value={form.email}
                            className="w-full h-12 bg-transparent border-2 border-white/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
                        />
                        <FaEnvelope className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg" />
                    </div>
    
                    <div className="relative w-full mb-6">
                        <input
                            type="number"
                            placeholder="Phone No."
                            required
                            name="phone"
                            onChange={submit}
                            value={form.phone}
                            className="w-full h-12 bg-transparent border-2 border-white/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
                        />
                        <FaPhone className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg" />
                    </div>

                    <div className="relative w-full mb-6">
                        <input
                            type="text"
                            placeholder="Address"
                            required
                            name="addres"
                            value={form.addres}
                            onChange={submit}
                            className="w-full h-12 bg-transparent border-2 border-white/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
                        />
                        <FaHouse className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg" />
                    </div>
                   
                    <div className="relative w-full mb-6">
                        {/* <input
                            type="text"
                            placeholder="service provid"
                            required
                            name="service"
                            onChange={submit}
                            className="w-full h-12 bg-transparent border-2 border-white/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
                        /> */}
                        <select className="w-full h-12 bg-transparent border-2 border-white/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white" onChange={submit} name="service">
                            <option value="" className="text-black">Select your service</option>
                            <option value="plumber" className="text-black">Plumber</option>
                            <option value="electrician" className="text-black">Electrician</option>
                            <option value="carpenter" className="text-black">Carpenter</option>
                            <option value="cleaner" className="text-black">Cleaner</option>
                        </select>
                        
                    </div>
    
                    <div className="relative w-full mb-6">
                        <input
                            type="password"
                            placeholder="Password"
                            name="password"
                            required
                            value={form.password}
                            onChange={submit}
                            
                            className="w-full h-12 bg-transparent border-2 border-white/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
                        />
                        <FaLock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg" />
                    </div>
    
                    <div className="text-center">
                        <button
                            type="submit"
                            className="w-full h-12 bg-white text-gray-800 font-bold rounded-full shadow-md hover:bg-gray-100 transition"
                        >
                            Sign Up
                        </button>
                    </div>
                </form>
    
                <div className="text-center mt-8">
                    <p>
                        Already have an account? <span onClick={() => navigator("/login")} style={{cursor: "pointer"}} className="font-semibold hover:underline">Login !!</span>
                    </p>
                </div>
            </div>
        </div>
    </div>
    </div>
    
    )
}   

export default ServiceProvider;
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhone, FaLock } from 'react-icons/fa'
import bg from "../assets/logbg.jpg";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RegisterUserFetcher } from "../Features/User/Register";

function SignUp() { 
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
        // console.log(form)
        dispatch(RegisterUserFetcher(form)).then((result)=>{
            console.log(result)
        })
    }
    return (
        <div className="pt-20 bg-[#F8DEBB]">
        <div className="w-full h-screen flex justify-center items-center bg-cover bg-center" style={{ backgroundImage: `url(${bg})` }}>
        <div className="w-full max-w-md bg-opacity-20 border-2 border-white/20 backdrop-blur-lg shadow-lg text-white rounded-xl p-8">
            <div className="w-full h-full flex flex-col justify-center items-center">
                <p className="text-xl font-semibold mb-8">Sign Up</p>
                
                <form className="w-full" onSubmit={handleSubmit}>
                    <div className="relative w-full mb-6">
                        <input
                            type="text"
                            placeholder="Name"
                            required
                            name="username"
                            onChange={submit}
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
                            className="w-full h-12 bg-transparent border-2 border-white/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
                        />
                        <FaPhone className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg" />
                    </div>
    
                    <div className="relative w-full mb-6">
                        <input
                            type="password"
                            placeholder="Password"
                            name="password"
                            required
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

export default SignUp;
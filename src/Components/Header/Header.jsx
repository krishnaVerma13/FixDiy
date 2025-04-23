import React from "react";
import { BsPersonFill } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import Logo from "../../assets/logo/FixDiy.png";
import { useState } from "react";

function Header() {

    const navigator = useNavigate();
    const logedIn = localStorage.getItem("LogedIn")

    function Check() {
        navigator("/login");
        // alert("Please login to access this feature");    
    }

    const [Isopen, setIsOpen] = useState(false);
    return (
        <header className="" >
            <nav  >
                <div className="w-full flex items-center justify-between p-4">
                    <div className="px-4 ">
                        <p className="text-4xl font-bold text-nowrap hover:cursor-pointer " onClick={() => navigator("/")}>FIX DIY</p>
                        {/* <img src={Logo} className="w-32" /> */}
                    </div>
                    <div className="flex">
                        <div className="flex space-x-12 rounded-full  py-2  ">
                            <a href="/" className="text-lg hover:font-semibold" >Home</a>
                            <a href="/about" className="text-lg hover:font-semibold">About Us</a>
                            <a onClick={() => setIsOpen(!Isopen)} className="text-lg hover:font-semibold hover:cursor-pointer">Services</a>
                            <a href="/contact" className="text-lg hover:font-semibold">Contact</a>
                            <a href="/termsandconduction" className="text-lg hover:font-semibold">T & C </a>
                        </div>
                            {Isopen && (
                                <div className="absolute top-14 right-52  w-40 bg-white text-black rounded shadow-lg">
                                    <a href="/plumbing" className="block px-4 py-2 hover:bg-gray-100">Plumber</a>
                                    <a href="/electrician" className="block px-4 py-2 hover:bg-gray-100">Electrician</a>
                                    <a href="/carpenting" className="block px-4 py-2 hover:bg-gray-100">Carpenter</a>
                                    <a href="/housecleaning" className="block px-4 py-2 hover:bg-gray-100">House Cleaning</a>
                                </div>
                            )}
                        <div className="px-6 py-2 ">
                            {
                                logedIn ?
                                    <BsPersonFill className="w-7 h-7 cursor-pointer" onClick={() => navigator("/userpage")} />

                                    :
                                    <BsPersonFill className="w-7 h-7 cursor-pointer" onClick={() => navigator("/login")} />
                            }

                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header;
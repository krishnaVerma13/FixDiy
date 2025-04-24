import { useState,React } from "react";
import { FaUser } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineSubject } from "react-icons/md";
import { RiMessageFill } from "react-icons/ri";
import bgImg from "../assets/ContactImg/bgImg.jpg"
import { SendMessagefetcher } from "../Features/Contact/NewMessage";
import { useDispatch } from "react-redux";

function Contact() {
    const dispatch=useDispatch()
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });
    const submit=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }
    const handelSubmit=(e)=>{
        e.preventDefault()
        // console.log(formData)
        dispatch(SendMessagefetcher(formData)).then((res)=>{
            console.log(res)
            if(res.payload._id){
                alert("Message Sent Successfully")
                setFormData({
                    username: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: ""
                })
            }
            else{
                alert("Email or Phone Number Already Exist")
                setFormData({
                    email:"",
                    phone:"",
                })
            }
        })
    }
    return (
        <div className="  bg-[#FFEFE0]">
            <div className="w-full text-center py-10 "><p className="text-[#7B3F00] font-bold text-5xl ">Get in Touch With Us</p></div>

            <div className="grid md:grid-cols-2 grid-cols-1 " >
                {/* Form Section */}
                <div className="w-full  justify-center items-center space-y-3 max-w-lg mx-auto p-4">
                    {/* Full Name */}
                    <div className="relative flex items-center">
                        <div className="absolute left-3 text-gray-500"><FaUser /></div>
                        <input
                            type="text"
                            placeholder="Full Name"
                            required
                            name="username"
                            value={formData.username}
                            onChange={submit}
                            className="bg-zinc-200 w-full py-4 pl-10 pr-4 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* Email Address */}
                    <div className="relative flex items-center">
                        <div className="absolute left-3 text-gray-500"><IoMdMail /></div>
                        <input
                            type="text"
                            placeholder="Email Address"
                            required
                            name="email"
                            value={formData.email}
                            onChange={submit}
                            className="bg-zinc-200 w-full py-4 pl-10 pr-4 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* Phone Number */}
                    <div className="relative flex items-center">
                        <div className="absolute left-3 text-gray-500"><FaPhoneAlt /></div>
                        <input
                            type="text"
                            placeholder="Phone Number"
                            required
                            name="phone"
                            value={formData.phone}
                            onChange={submit}
                            className="bg-zinc-200 w-full py-4 pl-10 pr-4 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* Subject */}
                    <div className="relative flex items-center">
                        <div className="absolute left-3 text-gray-500"><MdOutlineSubject /></div>
                        <input
                            type="text"
                            placeholder="Subject"
                            required
                            name="subject"
                            value={formData.subject}
                            onChange={submit}
                            className="bg-zinc-200 w-full py-4 pl-10 pr-4 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* Message/Query */}
                    <div className="relative flex items-center">
                        <div className="absolute left-3 top-5 text-gray-500"><RiMessageFill /></div>
                        <textarea
                            placeholder="Message/Query"
                            rows="4"
                            required
                            name="message"
                            value={formData.message}
                            onChange={submit}
                            className="bg-zinc-200 w-full py-4 pl-10 pr-4 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                    <div><button className="bg-[#7B3F00] text-white font-bold  font-afa  py-2 px-10 rounded-xl" onClick={handelSubmit}>Send Message</button></div>
                </div>
                <div className="flex items-end justify-center"> 
                    <img src={bgImg} className="" />
                </div>
                <div />
            </div>
            <div />
        </div>)
}

export default Contact;
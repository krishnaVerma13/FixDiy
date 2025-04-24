import React from "react";
import { useState } from "react";
import { CreateNewAppointment } from "../../Features/BookApointment/CreateAppointment";
import { useDispatch } from 'react-redux';

function Appointment () {
  const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        time: '',
        addres: '',
      });
    
      const handleChange = (e) => {
        setFormData({
          ...formData,
          [e.target.name]: e.target.value,
        })
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission, e.g., send data to an API
        // console.log('Form Data Submitted:', formData);
        dispatch(CreateNewAppointment(formData)).then((result)=>{
          console.log(result)
          if(result.payload._id){
            alert("Appointment Booked Successfully")
            setFormData({
              name: '',
              email: '',
              phone: '',
              service: '',
              date: '',
              time: '',
              addres: '',
            })
          }
          else{
            alert("Failed to Book Appointment Email And number Already Exist")
            setFormData({
              name: '',
              email: '',
              phone: '',
              service: '',
              date: '',
              time: '',
              addres: '',
            })
          }
        })

      };
    return(<>
       <div className="min-h-screen flex items-center justify-center bg-gray-50 py-10   ">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm w-full max-w-md border border-gray-100">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">Book a Home Service</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1" htmlFor="name">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-all"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-all"
              placeholder="johndoe@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1" htmlFor="phone">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-all"
              placeholder="+123 456 7890"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1" htmlFor="service">
              Service Type
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-all"
              required
            >
              <option value="">Select a service</option>
              <option value="cleaning">Cleaning</option>
              <option value="plumbing">Plumbing</option>
              <option value="electrical">Electrical</option>
              <option value="carpentry">Carpentry</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1" htmlFor="date">
              Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1" htmlFor="time">
              Time
            </label>
            <input
              type="time"
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1" htmlFor="address">
              Address
            </label>
            <textarea
              id="address"
              name="addres"
              value={formData.addres}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-all"
              rows="3"
              placeholder="Enter your full address"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gray-800 text-white py-2 px-4 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all"
          >
            Book Appointment
          </button>
        </div>
      </form>
    </div>
    </>)
}

export default Appointment;
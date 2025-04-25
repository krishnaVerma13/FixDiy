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
       <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4">
  <form
    onSubmit={handleSubmit}
    className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-200"
  >
    <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
      Book a Home Service
    </h2>

    <div className="space-y-5">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          placeholder="John Doe"
          required
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          placeholder="you@example.com"
          required
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          placeholder="+91 9876543210"
          required
        />
      </div>

      {/* Service Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          required
        >
          <option value="">Select a service</option>
          <option value="cleaning">Cleaning</option>
          <option value="plumbing">Plumbing</option>
          <option value="electrical">Electrical</option>
          <option value="carpentry">Carpentry</option>
        </select>
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          required
        />
      </div>

      {/* Time */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          required
        />
      </div>

      {/* Address */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
        <textarea
          name="addres"
          value={formData.addres}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          rows="3"
          placeholder="Your complete address"
          required
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-all font-medium shadow-sm"
      >
        Book Appointment
      </button>
    </div>
  </form>
</div>

    </>)
}

export default Appointment;
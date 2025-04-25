import React from "react";
import { useState } from "react";
import { FaUser, FaLock } from 'react-icons/fa';

function AdminLogin() {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const submit = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const [admin, setadmin] = useState({ "email": "diyadmin@gmail.com", "password": "Diy@1234" });

  const handelSubmit = (e) => {
    e.preventDefault();
    if (form.email === admin.email && form.password === admin.password) {
      window.localStorage.setItem('AdminLogedIn', true);
      window.location.href = '/adminhomepg';
    }
    else {
      alert("Invalid Credentials")
      setForm({
        email: '',
        password: '',
      });
    }
  }
    return (
      <div className="bg-orange-300 h-screen w-full flex justify-center items-center">
       
      <div className="w-full max-w-md bg-red-600 bg-opacity-20 border-2 border-black/20 backdrop-blur-lg shadow-lg text-white rounded-xl px-10 py-20 ">
        <form onSubmit={handelSubmit}>
          <h1 className="text-4xl text-center text-white font-semibold mb-8">Admin Login</h1>

          <div className="relative w-full mb-8">
            <input
              type="email"
              placeholder="email@gmail.com"
              required
              name="email"
              onChange={submit}
              value={form.email}
              className="w-full h-12 bg-transparent border-2 border-orange-950/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
            />
            <FaUser className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg" />
          </div>

          <div className="relative w-full mb-6">
            <input
              type="password"
              placeholder="Enter Password"
              required
              name="password"
              onChange={submit}
              value={form.password}
              className="w-full h-12 bg-transparent border-2 border-orange-950/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
            />
            <FaLock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg" />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="w-full h-12 hover:bg-slate-200 text-gray-800 font-bold rounded-full shadow-md bg-white transition"
            >
              Login
            </button>
          </div>


        </form>
      </div>
      </div>
    );
  }

  export default AdminLogin;
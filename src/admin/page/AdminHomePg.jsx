import React from "react";
import { useNavigate } from "react-router-dom";
import { User, MessageCircle, CalendarCheck, Shield } from 'lucide-react';

function AdminHomePg() {
  const navigate = useNavigate();

  const cards = [
    {
      title: 'User Table',
      icon: <User size={48} />,
      color: 'from-purple-500 to-indigo-600',
      route: '/adminhomepg/usertable',
    },
    {
      title: 'Service Providers',
      icon: <Shield size={48} />,
      color: 'from-green-500 to-emerald-600',
      route: '/adminhomepg/serviceprovidertable',
    },
    {
      title: 'Message Inbox',
      icon: <MessageCircle size={48} />,
      color: 'from-pink-500 to-rose-600',
      route: '/adminhomepg/messagetable',
    },
    {
      title: 'Booking Table',
      icon: <CalendarCheck size={48} />,
      color: 'from-yellow-400 to-orange-500',
      route: '/adminhomepg/bookingtable',
    },
  ];
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-white py-10">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-800 drop-shadow-md">Admin Dashboard</h1>
        <p className="text-lg text-gray-600 mt-2">Welcome! Select a section to manage</p>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() => navigate(card.route)}
            className={`cursor-pointer group rounded-2xl shadow-xl p-10 bg-gradient-to-br ${card.color} text-white transform hover:scale-105 transition duration-300 ease-in-out flex flex-col items-center justify-center`}
          >
            <div className="mb-4">{card.icon}</div>
            <h2 className="text-2xl font-bold group-hover:underline">{card.title}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminHomePg;
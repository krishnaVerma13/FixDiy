import React from "react";
import { useNavigate } from "react-router-dom";

function AdminHomePg() {
  const navigate = useNavigate();
  return (
    <div>
      <div className="flex justify-center my-10 ">
        <p className="text-3xl font-bold">Admin Page </p>
      </div>
      <div className="flex  justify-center  container p-5 w-full">
        <div className="space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 space-x-20 ">
          <div onClick={()=>{navigate('/adminhomepg/usertable')}} className="w-96 h-96 rounded-lg shadow-md bg-slate-500 flex justify-center items-center ">
            <p className="text-3xl font-bold">User table !! </p>
          </div>
          <div onClick={()=>{navigate('/adminhomepg/serviceprovidertable')}} className="w-96 h-96 rounded-lg shadow-md bg-zinc-600 flex justify-center items-center">
            <p className="text-3xl font-bold">Service provider</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 space-x-20 ">
          <div onClick={()=>{navigate('/adminhomepg/messagetable')}} className="w-96 h-96 rounded-lg shadow-md bg-red-400 flex justify-center items-center ">
            <p className="text-3xl font-bold">Message inbox !! </p>
          </div>
          <div onClick={()=>{navigate('/adminhomepg/bookingtable')}} className="w-96 h-96 rounded-lg shadow-md bg-orange-400 flex justify-center items-center">
            <p className="text-3xl font-bold">Booking table</p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export default AdminHomePg;
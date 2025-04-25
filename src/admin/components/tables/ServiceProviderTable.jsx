import { useDispatch } from 'react-redux';
import React, { useEffect,useState } from 'react';
import { GetSevricesFetcher } from '../../../Features/ServiceProvider/FindAllServices';
function ServiceProviderTable() {
  const dispatch = useDispatch();
    const [services, Setservices] = useState([]);
    useEffect(()=>{
        dispatch(GetSevricesFetcher()).then((res)=>{
          console.log(res)
          Setservices(res.payload.data)
        })
      },[])
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
    <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 drop-shadow-md">
      Service Provider Table
    </h1>
  
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-xl shadow-md">
        <thead className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
          <tr>
            <th className="py-3 px-6 text-left text-lg font-semibold">No.</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Username</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Email</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Phone Number</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Service</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Address</th>
          </tr>
        </thead>
        <tbody>
          {services && services.length >= 1 && Array.isArray(services) ? (
            services.map((user, index) => (
              <tr
                key={index}
                className={`hover:bg-gray-100 transition duration-200 ${
                  index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                }`}
              >
                <td className="py-4 px-6 font-medium">{index + 1}</td>
                <td className="py-4 px-6">{user.spname}</td>
                <td className="py-4 px-6">{user.email}</td>
                <td className="py-4 px-6">{user.phone}</td>
                <td className="py-4 px-6">{user.service}</td>
                <td className="py-4 px-6">{user.addres}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="py-4 px-6 text-center text-gray-500">
                No service providers found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
  
  );
}   

export default ServiceProviderTable;
import { useDispatch } from 'react-redux';
import React, { useEffect,useState } from 'react';
import { GetApointmentFetcher } from '../../../Features/BookApointment/GetAllApointment';
function BookingTable() {
  const dispatch = useDispatch();
      const [Appointment, SetAppointment] = useState([]);
      useEffect(()=>{
          dispatch(GetApointmentFetcher()).then((res)=>{
            console.log(res)
            SetAppointment(res.payload.data)
          })
        },[])
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
  <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 drop-shadow-md">
    Booking Table
  </h1>

  <div className="overflow-x-auto">
    <table className="min-w-full bg-white rounded-xl shadow-md">
      <thead className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
        <tr>
          <th className="py-3 px-6 text-left text-lg font-semibold">No.</th>
          {/* <th className="py-3 px-6 text-left text-lg font-semibold">Username</th> */}
          <th className="py-3 px-6 text-left text-lg font-semibold">Email</th>
          <th className="py-3 px-6 text-left text-lg font-semibold">Phone Number</th>
          <th className="py-3 px-6 text-left text-lg font-semibold">Service</th>
          <th className="py-3 px-6 text-left text-lg font-semibold">Address</th>
          <th className="py-3 px-6 text-left text-lg font-semibold">Date</th>
          <th className="py-3 px-6 text-left text-lg font-semibold">Time</th>
        </tr>
      </thead>
      <tbody>
        {Appointment && Appointment.length >= 1 && Array.isArray(Appointment) ? (
          Appointment.map((user, index) => (
            <tr
              key={index}
              className={`hover:bg-gray-100 transition duration-200 ${
                index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
              }`}
            >
              <td className="py-4 px-6 font-medium">{index + 1}</td>
              {/* <td className="py-4 px-6">{user.username}</td> */}
              <td className="py-4 px-6">{user.email}</td>
              <td className="py-4 px-6">{user.phone}</td>
              <td className="py-4 px-6">{user.service}</td>
              <td className="py-4 px-6">{user.addres}</td>
              <td className="py-4 px-6">{user.date}</td>
              <td className="py-4 px-6">{user.time}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="8" className="py-4 px-6 text-center text-gray-500">
              No bookings found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</div>

  );
}
export default BookingTable;
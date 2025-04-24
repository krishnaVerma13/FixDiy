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
    <div>
      <h1>Booking Table</h1>
      <div className='w-full h-full flex flex-col justify-center items-center'>
      <table className='border-2 border-black w-1/2'>
        <tr className='border-2 border-black w-1/2'>
          <th>Username</th>
          <th>Email</th>
          <th>PhoneNumber</th>
          <th>Service</th>
          <th>Address</th>
          <th>Date</th>
          <th>Time</th>
        </tr>
        {
          Appointment && Appointment.length>=1 && Array.isArray(Appointment) && Appointment.map((user, index) => (
            <tr className='border-2 border-black w-1/2 text-center' key={index}>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.service}</td>
              <td>{user.addres}</td>
              <td>{user.phone}</td>
              <td>{user.time}</td>
            </tr>
          ))
        }
        <tr>
          
        </tr>
      </table>
      </div>
    </div>
  );
}
export default BookingTable;
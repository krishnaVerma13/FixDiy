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
    <div>
      <h1>Service Provider Table</h1>
      {/* Add your table implementation here */}
      <div className='w-full h-full flex flex-col justify-center items-center'>
      <table className='border-2 border-black w-1/2'>
        <tr className='border-2 border-black w-1/2'>
          <th>Username</th>
          <th>Email</th>
          <th>PhoneNumber</th>
          <th>Service</th>
          <th>Address</th>
        </tr>
        {
          services && services.length>=1 && Array.isArray(services) && services.map((user, index) => (
            <tr className='border-2 border-black w-1/2 text-center' key={index}>
              <td>{user.spname}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.service}</td>
              <td>{user.addres}</td>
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

export default ServiceProviderTable;
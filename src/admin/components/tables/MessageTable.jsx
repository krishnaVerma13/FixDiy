import { useDispatch } from 'react-redux';
import React, { useEffect,useState } from 'react';
import { GetContactFetcher } from '../../../Features/Contact/GetAllContacts';
function MessageTable() {
  const dispatch = useDispatch();
  const [Contacts, setContacts] = useState([]);
  useEffect(()=>{
    dispatch(GetContactFetcher()).then((res)=>{
      console.log(res)
      setContacts(res.payload.data)
    })
  },[])
  return (
    <div>
      <h1>Message Table</h1>
      <div className='w-full h-full flex flex-col justify-center items-center'>
      <table className='border-2 border-black w-1/2'>
        <tr className='border-2 border-black w-1/2'>
          <th>Username</th>
          <th>Email</th>
          <th>PhoneNumber</th>
          <th>Message</th>
          <th>Subject</th>
        </tr>
        {
          Contacts && Contacts.length>=1 && Array.isArray(Contacts) && Contacts.map((user, index) => (
            <tr className='border-2 border-black w-1/2 text-center' key={index}>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.message}</td>
              <td>{user.subject}</td>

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

export default MessageTable;
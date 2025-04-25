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
    <div className="min-h-screen bg-gray-100 py-10 px-4">
    <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 drop-shadow-md">
      Message Inbox Table
    </h1>
  
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-xl shadow-md">
        <thead className="bg-gradient-to-r from-rose-500 to-pink-500 text-white">
          <tr>
            <th className="py-3 px-6 text-left text-lg font-semibold">No.</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Username</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Email</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Phone Number</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Message</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Subject</th>
          </tr>
        </thead>
        <tbody>
          {Contacts && Contacts.length >= 1 && Array.isArray(Contacts) ? (
            Contacts.map((user, index) => (
              <tr
                key={index}
                className={`hover:bg-gray-100 transition duration-200 ${
                  index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                }`}
              >
                <td className="py-4 px-6 font-medium">{index + 1}</td>
                <td className="py-4 px-6">{user.username}</td>
                <td className="py-4 px-6">{user.email}</td>
                <td className="py-4 px-6">{user.phone}</td>
                <td className="py-4 px-6 max-w-xs truncate" title={user.message}>
                  {user.message}
                </td>
                <td className="py-4 px-6 max-w-xs truncate" title={user.subject}>
                  {user.subject}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="py-4 px-6 text-center text-gray-500">
                No messages found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
  
  );
}   

export default MessageTable;
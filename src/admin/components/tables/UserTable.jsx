import { useDispatch } from 'react-redux';
import React, { useEffect,useState } from 'react';
import { GetUserFetcher } from '../../../Features/User/GetAllUser';
function UserTable() {
  const dispatch = useDispatch();
  const [users, setUsers] = useState([]);
  useEffect(()=>{
    dispatch(GetUserFetcher()).then((res)=>{
      // console.log(res)
      setUsers(res.payload.data)
    })
  },[])
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
    <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 drop-shadow-md">
      User Table
    </h1>
  
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-xl shadow-md">
        <thead className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <tr>
            <th className="py-3 px-6 text-left text-lg font-semibold">No.</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Username</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Email</th>
            <th className="py-3 px-6 text-left text-lg font-semibold">Phone Number</th>
          </tr>
        </thead>
        <tbody>
          {users && users.length >= 1 && Array.isArray(users) ? (
            users.map((user, index) => (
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
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="py-4 px-6 text-center text-gray-500">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
  
  );
}

export default UserTable;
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
    <div>
      <h1>User Table</h1>
      <div className='w-full h-full flex flex-col justify-center items-center'>
      <table className='border-2 border-black w-1/2'>
        <tr className='border-2 border-black w-1/2'>
          <th>Username</th>
          <th>Email</th>
          <th>PhoneNumber</th>
        </tr>
        {
          users && users.length>=1 && Array.isArray(users) && users.map((user, index) => (
            <tr className='border-2 border-black w-1/2 text-center' key={index}>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
            </tr>
          ))
        }
        <tr>
          
        </tr>
      </table>
      </div>
      {/* Add your table implementation here */}
    </div>
  );
}

export default UserTable;
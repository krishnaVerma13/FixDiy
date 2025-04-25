import profileimg from '../assets/useProfile/useProfile.jpg';
import { UserFetcher } from '../Features/User/FindUserById';
import { FindServiceProvider } from '../Features/ServiceProvider/FindSingleServiceProvider';
import { useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';

export default function UserPage() {
  const [udata, setUdata] = useState({});
//   const [admin,setadmin] = useState({"email":"diyadmin@gmail.com","password":"Diy@1234"});
  const dispatch = useDispatch();
  const id = window.localStorage.getItem('uid');
  console.log(id);
  const logout = () => {
    localStorage.removeItem('LogedIn');
    localStorage.removeItem('uid');
    localStorage.removeItem('ServiceProviderLogedIn');
    localStorage.removeItem('LogedIn');
    window.location.href = '/';
  };
  useEffect(() => {
    var form = { id: id };
    dispatch(UserFetcher(form)).then((result) => {
      console.log(result);
      if(result.payload.data._id){
        setUdata(result.payload.data);

      }
    });
    dispatch(FindServiceProvider(form)).then((result) => {
      if(result.payload.data._id){
        setUdata(result.payload.data);
      }
      console.log(result);
    });
  }, []);
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 bg-gradient-to-r from-yellow-100 to-brown-300 min-h-screen p-6">
      {/* Profile Image */}
      <div className="flex justify-center items-center p-4">
        <img
          src={profileimg}
          alt="Profile"
          className="h-3/4 w-auto rounded-full shadow-2xl object-cover"
        />
      </div>
    
      {/* User Information */}
      <div className="flex flex-col justify-center items-center space-y-6 w-full px-6 md:px-12">
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg space-y-6">
          {/* User Name */}
          <div>
            <p className="text-lg font-semibold text-brown-600">User Name:</p>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-brown-400 transition"
              placeholder={udata.username ? udata.username : udata.spname}
            />
          </div>
    
          {/* Email */}
          <div>
            <p className="text-lg font-semibold text-brown-600">Email:</p>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-brown-400 transition"
              placeholder={udata.email}
            />
          </div>
    
          {/* Phone Number */}
          <div>
            <p className="text-lg font-semibold text-brown-600">Phone Number:</p>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-brown-400 transition"
              placeholder={udata.phone}
            />
          </div>
        {/* Log Out Button */}
        <div className="flex justify-center items-center mt-6">

        <button
          className="mt-6 px-6 py-3 bg-slate-300 text-black rounded-full hover:bg-brown-700 transition-all"
          onClick={logout}
        >
          Log Out
        </button>

        </div>
        </div>
    
      </div>
    </div>
    
    )
}
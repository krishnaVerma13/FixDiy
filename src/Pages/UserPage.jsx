import profileimg from '../assets/useProfile/useProfile.jpg';
import { UserFetcher } from '../Features/User/FindUserById';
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
    window.location.href = '/';
  };
  useEffect(() => {
    var form = { id: id };
    dispatch(UserFetcher(form)).then((result) => {
      console.log(result);
      setUdata(result.payload.data);
    });
  }, []);
    return (
        <div className="grid grid-cols-2 ">
            <div className="flex justify-center  ">
                <img src={profileimg} className="h-5/6 w-full" />
            </div>
            <div className="flex flex-col justify-center items-center space-y-4 ">
                <div className="flex flex-col items-center space-y-5 w-3/4 ">
                    <div >
                        <p>User Name:- </p>
                        <input type="text" className="border-2  border-gray-300 rounded-lg px-4 py-2" placeholder={udata.username} />
                    </div>
                    <div>
                        <p>Email:-</p>
                        <input type="email" className="border-2 border-gray-300 rounded-lg px-4 py-2" placeholder={udata.email} />
                    </div>
                    <div>
                        <p>Phone Number:-</p>
                        <input type="text" className="border-2 border-gray-300 rounded-lg px-4 py-2" placeholder={udata.phone}/>
                    </div>
                </div>
                <button className="px-5 py-2 bg-blue-500 text-white rounded-lg " onClick={logout}>LogOut</button>
            </div>
        </div>
    )
}
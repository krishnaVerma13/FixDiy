// import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { FaUser, FaLock } from 'react-icons/fa';
import { LoginUserFetcher } from '../Features/User/Login';
import { LoginServiceProviderFetcher } from '../Features/ServiceProvider/LoginServiceProvider';
import { useDispatch } from 'react-redux';
import bg from '../assets/logbg.jpg';
import {  useState } from 'react';
function Login() {
  // const navigator = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const submit = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handelSubmit = (e) => {
    e.preventDefault();
    // console.log(form)
    dispatch(LoginUserFetcher(form)).then((result) => {
      console.log(result);
      console.log(result.payload.tkn);
      if (result.payload.tkn) {
        console.log("success")
        localStorage.setItem('uid', result.payload.data._id);
        localStorage.setItem('tkn', result.payload.accessToken);
        localStorage.setItem('LogedIn', true);
        window.location.href = '/';
      }
       else {
        // console.log("fail")
        dispatch(LoginServiceProviderFetcher(form)).then((result)=>{
          // console.log(result);
          if (result.payload.tkn) {
            console.log("success")
            localStorage.setItem('uid', result.payload.data._id);
            localStorage.setItem('tkn', result.payload.accessToken);
            localStorage.setItem('ServiceProviderLogedIn', true);
            localStorage.setItem('LogedIn', true);
            window.location.href = '/';
          }
          else{
          alert('Invalid Credentials');
          setForm({
            email: '',
            password: '',
          });
          }
        })
        
        
      }
    });
  };
  return (
    <div className="pt-20 bg-[#F8DEBB]">
      <div
        className="flex justify-center items-center min-h-screen bg-cover bg-center"
        style={{ backgroundImage:` url(${bg}) `}}
      >
        <div className="w-full max-w-md bg-opacity-20 border-2 border-white/20 backdrop-blur-lg shadow-lg text-white rounded-xl p-10">
          <form onSubmit={handelSubmit}>
            <h1 className="text-3xl text-center mb-8">Login</h1>

            <div className="relative w-full mb-6">
              <input
                type="email"
                placeholder="email@gmail.com"
                required
                name="email"
                onChange={submit}
                value={form.email}
                className="w-full h-12 bg-transparent border-2 border-white/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
              />
              <FaUser className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg" />
            </div>

            <div className="relative w-full mb-6">
              <input
                type="password"
                placeholder="Enter Password"
                required
                name="password"
                onChange={submit}
                value={form.password}
                className="w-full h-12 bg-transparent border-2 border-white/20 rounded-full text-sm px-6 pr-12 focus:outline-none placeholder-white"
              />
              <FaLock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg" />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="w-full h-12 bg-white text-gray-800 font-bold rounded-full shadow-md hover:bg-gray-100 transition"
              >
                Login
              </button>
            </div>

            <div className="text-center mt-8">
              <p>Don't have an account?
                <Link to="/signup" className="font-semibold hover:underline">
                  Register
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
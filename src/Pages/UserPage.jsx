import profileimg from "../assets/useProfile/useProfile.jpg"

export default function UserPage() {
    const logout = () => {
        localStorage.removeItem("LogedIn")
        window.location.href = "/"
    }
    return (
        <div className="grid grid-cols-2 ">
            <div className="flex justify-center  ">
                <img src={profileimg} className="h-5/6 w-full" />
            </div>
            <div className="flex flex-col justify-center items-center space-y-4 ">
                <div className="flex flex-col items-center space-y-5 w-3/4 ">
                    <div >
                        <p>User Name:- </p>
                        <input type="text" className="border-2  border-gray-300 rounded-lg px-4 py-2" placeholder="User Name" />
                    </div>
                    <div>
                        <p>Email:-</p>
                        <input type="email" className="border-2 border-gray-300 rounded-lg px-4 py-2" placeholder="Email" />
                    </div>
                    <div>
                        <p>Phone Number:-</p>
                        <input type="text" className="border-2 border-gray-300 rounded-lg px-4 py-2" placeholder="Phone Number" />
                    </div>
                </div>
                <button className="px-5 py-2 bg-blue-500 text-white rounded-lg " onClick={logout}>LogOut</button>
            </div>
        </div>
    )
}
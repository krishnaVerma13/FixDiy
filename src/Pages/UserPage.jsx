import profileimg from "../assets/useProfile/useProfile.jpg"

export default function UserPage() {
    const logout=()=>{
        localStorage.removeItem("LogedIn")
        window.location.href="/"
    }
    return(
        <div className="grid grid-cols-2 ">
            <div className="flex justify-center  ">
            <img src={profileimg} className="h-5/6 w-full" />
            </div>
        <div className="flex flex-col justify-center items-center space-y-4">
            <h1 className="text-3xl font-bold">User Profile</h1>
            <button className="px-5 py-2 bg-blue-500 text-white rounded-lg " onClick={logout}>LogOut</button>
        </div>
        </div>
    )
}
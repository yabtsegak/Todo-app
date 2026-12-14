import { useState } from "react";
import { User, Settings, LogOut, ChevronDown } from "lucide-react";



import { useNavigate } from "react-router-dom";


const UserProfile = () => {

  const [open, setOpen] = useState(false);
  const nav = useNavigate();

const data = JSON.parse(localStorage.getItem("todoapp"));
const img=data.user.image;

  return (
   <div className="flex justify-between items-center w-full"> <img
        src={img||"https://i.pravatar.cc/100"}
        alt="Profile"
        className="w-10 h-10 rounded-full object-cover"
        onClick={() => nav("/profile")}
      />
  
  {/* Left child */}
  <div onClick={() => setOpen(false)}>
    <h1 className="text-xl font-bold">My Todos</h1>
  </div>

  {/* Right child - Profile */}
  <div className="relative pdl-8">
    
    <button
      onClick={() => setOpen(!open)}
      className="flex items-center gap-3 cursor-pointer"
    >

      <div className="text-left hidden sm:block">
        <p className="text-sm font-semibold text-gray-800">{data.user.userName}</p>
        
      </div>

      <ChevronDown size={16} />
    </button>
  </div>


      {open && (
        <div className="absolute right-0 mt-3 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">

          <button className="flex items-center gap-3 px-4 py-2 w-full hover:bg-gray-50">
            <User size={17} />
            Profile
          </button>

          <button className="flex items-center gap-3 px-4 py-2 w-full hover:bg-gray-50">
            <Settings size={17} />
            Settings
          </button>

          <hr className="my-2" />

          <button className="flex items-center gap-3 px-4 py-2 w-full text-red-500 hover:bg-red-50">
            <LogOut size={17} />
            Logout
          </button>

        </div>
      )}

    </div>
  );
};

export default UserProfile;
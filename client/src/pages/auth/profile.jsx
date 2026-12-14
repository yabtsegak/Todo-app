
import { useState} from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  Camera,
  User,
  Mail,
  ArrowLeft,
  Save,
} from "lucide-react";

import { editProfile } from "../../store/auth-slice";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, } = useSelector(
    (state) => state.auth
  );

  const [userName, setUserName] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  // Select profile image
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Please select a valid image");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("Image must be less than 5MB");
        return;
      }

      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Update profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("userName", userName);

    if (image) {
      formData.append("image", image);
    }

    const result = await dispatch(editProfile(formData));

    if (editProfile.fulfilled.match(result)) {
      navigate("/list/todos");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">

      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">

          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg hover:bg-gray-200 transition"
          >
            <ArrowLeft size={22} />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              My Profile
            </h1>

            <p className="text-gray-500 text-sm">
              Manage your personal information
            </p>
          </div>

        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          {/* Top Banner */}
          <div className="h-36 bg-gradient-to-r from-blue-600 to-indigo-500" />

          <div className="px-6 sm:px-10 pb-10">

            {/* Profile Image */}
            <div className="flex justify-center sm:justify-start -mt-16 mb-8">

              <label className="relative cursor-pointer group">

                <img
                  src={preview}
                  alt="Profile"
                  className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-md"
                />

                <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                  <Camera size={28} className="text-white" />
                </div>

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />

              </label>

            </div>

            {/* User Information */}
            <div className="mb-8">

              <h2 className="text-xl font-bold text-gray-800">
                {user?.userName || "User"}
              </h2>

              <p className="text-gray-500 text-sm">
                {user?.email}
              </p>

            </div>

            <hr className="mb-8" />

            {/* Edit Form */}
            <form onSubmit={handleSubmit}>

              <h3 className="text-lg font-semibold text-gray-800 mb-6">
                Personal Information
              </h3>

              {/* Username */}
              <div className="mb-6">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>

                <div className="relative">

                  <User
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your username"
                    required
                  />

                </div>

              </div>

              {/* Email */}
              <div className="mb-8">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    value={user?.email || ""}
                    disabled
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed"
                  />

                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Email address cannot be changed.
                </p>

              </div>

              {/* Save Button */}
              <div className="flex justify-end">

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition disabled:opacity-50"
                >

                 
                      <Save size={18} />
                      Save Changes
                    
            
                </button>

              </div>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
import { useEffect, useState } from "react";
import axios from "axios";
import { useAppSelector } from "../../hooks/useAuth";

const ProfilePage = () => {
  const { user } = useAppSelector((state) => state.auth);

  const userId = user?._id;

  console.log("ProfilePage mounted");

  const [personalInfo, setPersonalInfo] = useState({
    username: "",
    name: "",
    email: "",
    dob: "",
  });

  const [passwordInfo, setPasswordInfo] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    let storedPassword = localStorage.getItem("passwordInfo");

    if (!storedPassword) {
      localStorage.setItem(
        "passwordInfo",
        JSON.stringify({
          currentPassword: "whitelotus",
          newPassword: "",
        })
      );

      const defaultPasswordInfo = localStorage.getItem("passwordInfo");

      if (defaultPasswordInfo) {
        console.log(
          "Password set in localStorage:",
          JSON.parse(defaultPasswordInfo)
        ); // Verify data
        setPasswordInfo(JSON.parse(defaultPasswordInfo));
        console.log(defaultPasswordInfo);
      }
    } else {
      setPasswordInfo(JSON.parse(storedPassword));
    }
  }, []);

  useEffect(() => {
    try {
      axios
        .get(`http://localhost:5000/api/user/id/${userId}`, {
          withCredentials: true,
        })
        .then((response) => {
          setPersonalInfo(response.data);
        });
    } catch (error) {
      console.log("error: " + error);
    }
  }, []);

  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setPersonalInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePasswordInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setPasswordInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    setIsInfoEditable(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    localStorage.setItem("personalInfo", JSON.stringify(personalInfo));
    localStorage.setItem("passwordInfo", JSON.stringify(passwordInfo));

    setIsInfoEditable(false);
    setIsPasswordEditable(false);
  };

  const [isInfoEditable, setIsInfoEditable] = useState(false);
  const [isPasswordEditable, setIsPasswordEditable] = useState(false);

  return (
    <div className="min-h-screen bg-[#e6f7f9] text-[#222]">
      {/* Banner */}
      <section className="text-center py-10 bg-white">
        <h2 className="text-lg">
          Welcome back,{" "}
          <span className="text-sky-600 font-semibold">
            {personalInfo.name}!
          </span>
        </h2>
        <p className="text-sm">Ready to plan your next event?</p>
        <button className="mt-4 bg-sky-500 text-white py-2 px-4 rounded-full">
          + Create New Event
        </button>
      </section>

      {/* Avatar */}
      <section className="bg-[#b3e5fc] py-12 text-center">
        <div className="mx-auto w-24 h-24 bg-gray-300 rounded-full"></div>
        <p className="mt-4 font-bold text-lg">{personalInfo.name}</p>
      </section>

      {/* Form and Actions */}
      <section className="flex flex-col md:flex-row p-8 gap-6">
        <div className="w-full md:w-1/2 bg-white p-6 rounded-lg shadow">
          <h3 className="text-sky-600 font-semibold mb-4">
            Personal Information
          </h3>
          <form className="space-y-4" onSubmit={handleSave}>
            <input
              name="username"
              value={personalInfo.username}
              disabled
              className="w-full p-2 border rounded bg-gray-100"
            />
            <input
              name="name"
              value={personalInfo.name}
              onChange={handlePersonalInfoChange}
              disabled={!isInfoEditable}
              className={`w-full p-2 border rounded ${
                !isInfoEditable ? "bg-gray-100" : ""
              }`}
            />
            <input
              name="email"
              value={personalInfo.email}
              onChange={handlePersonalInfoChange}
              disabled={!isInfoEditable}
              className={`w-full p-2 border rounded ${
                !isInfoEditable ? "bg-gray-100" : ""
              }`}
            />
            <input
              name="dob"
              type="date"
              value={personalInfo.dob}
              onChange={handlePersonalInfoChange}
              disabled={!isInfoEditable}
              className={`w-full p-2 border rounded ${
                !isInfoEditable ? "bg-gray-100" : ""
              }`}
            />

            <input
              name="currentPassword"
              type={showPassword ? "text" : "password"}
              value={passwordInfo.currentPassword}
              readOnly
              className={`w-full p-2 border rounded `}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-sky-500 mt-2"
            >
              {showPassword ? "Hide Password" : "Show Password"}
            </button>

            <input
              name="newPassword"
              type="password"
              placeholder="New Password"
              value={passwordInfo.newPassword}
              onChange={handlePasswordInfoChange}
              disabled={!isPasswordEditable}
              className={`w-full p-2 border rounded ${
                !isPasswordEditable ? "bg-gray-100" : ""
              }`}
            />

            {(isInfoEditable || isPasswordEditable) && (
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-500 text-white rounded"
                >
                  Save {isInfoEditable ? "Personal Info" : "Password"}
                </button>
              </div>
            )}
          </form>
        </div>

        <div className="w-full md:w-1/2 bg-sky-100 p-6 rounded-lg shadow space-y-4 flex flex-col justify-center">
          <button
            onClick={() => setIsInfoEditable(true)}
            className="bg-sky-600 text-white py-2 px-4 rounded"
          >
            Edit Personal Information
          </button>
          <button
            onClick={() => setIsPasswordEditable(true)}
            className="bg-sky-600 text-white py-2 px-4 rounded"
          >
            Password and Security
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;

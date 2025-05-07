import { useEffect, useState } from "react";
import axios from "axios";
import { useAppSelector } from "../../hooks/useAuth";

const ProfilePage = () => {
  const { user } = useAppSelector((state) => state.auth);
  const userId = user?._id;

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
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [personalInfoSuccess, setPersonalInfoSuccess] = useState(""); // New state for personal info success

  const [isInfoEditable, setIsInfoEditable] = useState(false);
  const [isPasswordEditable, setIsPasswordEditable] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/api/users/id/${userId}`,
          { withCredentials: true }
        );
        const data = res.data;

        const formattedDateOfBirth = data.dateOfBirth
          ? new Date(data.dateOfBirth).toISOString().split("T")[0]
          : "";

        setPersonalInfo({
          username: data.username,
          name: data.name,
          email: data.email,
          dob: formattedDateOfBirth,
        });
      } catch (error) {
        console.log("Error fetching profile:", error);
      }
    };

    if (userId) fetchData();
  }, [userId]);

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
    setIsPasswordEditable(false);
    setPasswordError("");
    setPasswordSuccess("");
    setPersonalInfoSuccess(""); // Reset personal info success message
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    // Update personal info
    if (isInfoEditable) {
      axios
        .patch(
          `http://localhost:4000/api/users/update/${userId}`,
          personalInfo,
          { withCredentials: true }
        )
        .then(() => {
          setIsInfoEditable(false);
          setPersonalInfoSuccess("Personal information updated successfully!"); // Set success message for personal info
          setTimeout(() => setPersonalInfoSuccess(""), 3000); // Clear after 3 seconds
        })
        .catch((err) => {
          console.error("Failed to update personal info:", err);
        });
    }

    // Update password
    if (isPasswordEditable && passwordInfo.newPassword) {
      axios
        .patch(
          `http://localhost:4000/api/users/password/${userId}`,
          passwordInfo,
          { withCredentials: true }
        )
        .then(() => {
          setIsPasswordEditable(false);
          setPasswordError("");
          setPasswordSuccess("Password updated successfully!");
          setPasswordInfo({ currentPassword: "", newPassword: "" });

          // Clear the success message after a delay (optional)
          setTimeout(() => setPasswordSuccess(""), 3000);
        })
        .catch((err) => {
          console.error("Failed to update password:", err);
          const errorMsg =
            err.response?.data?.message || "Failed to update password.";
          setPasswordError(errorMsg);
        });
    }
  };

  return (
    <div className="min-h-screen bg-[#e6f7f9] text-[#222] flex justify-center items-start pt-16">
      <section className="bg-white p-8 rounded-lg shadow-md w-full md:w-3/4 lg:w-1/2">
        {/* Banner */}
        <div className="text-center mb-6">
          <h2 className="text-lg">
            Welcome back,{" "}
            <span className="text-sky-600 font-semibold">
              {personalInfo.name}!
            </span>
          </h2>
          <p className="text-sm">Ready to plan your next event?</p>
        </div>

        {/* Form and Actions */}
        <form className="space-y-6" onSubmit={handleSave}>
          <div className="space-y-4">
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

            {(isPasswordEditable || passwordError || passwordSuccess) && (
              <>
                <div className="mt-6">
                  <h3 className="text-sky-600 font-semibold">
                    Password and Security
                  </h3>
                  <p className="text-sm text-gray-500">
                    *Note: Please provide your current password for account
                    safety.
                  </p>
                  <input
                    name="currentPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Current Password"
                    value={passwordInfo.currentPassword}
                    onChange={handlePasswordInfoChange}
                    disabled={!isPasswordEditable}
                    className={`w-full p-2 border rounded ${
                      !isPasswordEditable ? "bg-gray-100" : ""
                    }`}
                  />

                  {passwordError && (
                    <p className="text-red-500 text-sm">{passwordError}</p>
                  )}
                  {passwordSuccess && (
                    <p className="text-green-500 text-sm">{passwordSuccess}</p>
                  )}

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
                </div>
              </>
            )}

            {/* Success message for personal info */}
            {personalInfoSuccess && (
              <p className="text-green-500 text-sm mt-4">
                {personalInfoSuccess}
              </p>
            )}

            {(isInfoEditable || isPasswordEditable) && (
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 border rounded hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-500 text-white rounded hover:bg-sky-600 transition-colors"
                >
                  Save {isInfoEditable ? "Personal Info" : "Password"}
                </button>
              </div>
            )}
          </div>
        </form>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-6 justify-center">
          <button
            onClick={() => setIsInfoEditable(true)}
            className="bg-sky-600 text-white py-2 px-4 rounded hover:bg-sky-700 transition-colors"
          >
            Edit Personal Information
          </button>
          <button
            onClick={() => setIsPasswordEditable(true)}
            className="bg-sky-600 text-white py-2 px-4 rounded hover:bg-sky-700 transition-colors"
          >
            Password and Security
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;

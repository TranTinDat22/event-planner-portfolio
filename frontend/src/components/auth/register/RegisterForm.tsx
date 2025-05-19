import React, { useState } from "react";
import { authApi } from "@/constants/api";
import { navigate } from "@/helpers/navigate";
import handleAxiosError from "@/errors/axiosErrors";
import { RoutePath } from "@/constants/route.constants";
import AvatarUpload from "@/components/auth/register/AvatarUpload";
import TextInput from "@/components/auth/register/TextInput";
import { convertToBase64 } from "@/helpers/base64";
import { initialFormData } from "@/constants/form.constants";
import {
  ValidationErrors,
  validateRegisterForm,
} from "@/validation/registerValidation";

// Define the fields for the registration form
const fields = [
  { id: "username", label: "Username", type: "text" },
  { id: "name", label: "Full Name", type: "text" },
  { id: "email", label: "Email", type: "email" },
  { id: "dateOfBirth", label: "Date of Birth", type: "date" },
  { id: "password", label: "Password", type: "password" },
  {
    id: "confirmPassword",
    label: "Confirm Password",
    type: "password",
  },
];

export default function FormRegister() {
  // State for form data
  const [formData, setFormData] = useState(initialFormData);

  // State for validation errors
  const [errors, setErrors] = useState<ValidationErrors>({});
  // State for API/general errors
  const [error, setError] = useState("");
  // State for loading indicator
  const [isLoading, setIsLoading] = useState(false);

  // Handle input field changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle avatar file upload and convert to base64
  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 100KB limit based on backend
      const maxSizeInKB = 100;
      const maxSizeInBytes = maxSizeInKB * 1024;

      if (file.size > maxSizeInBytes) {
        const sizeInKB = (file.size / 1024).toFixed(2);
        alert(
          `Image too large! Your image is ${sizeInKB}KB. Maximum allowed is ${maxSizeInKB}KB.`
        );
        return;
      }

      try {
        const base64 = await convertToBase64(file);
        setFormData((prev) => ({ ...prev, avatar: base64 as string }));
      } catch (err) {
        alert("Failed to read file.");
        console.error("File conversion error:", err);
      }
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.clear();

    // Validate form data
    const errors = validateRegisterForm(formData);
    if (Object.keys(errors).length > 0) {
      setErrors(errors); 
      return;
    }
    setIsLoading(true);
    setError("");

    try {
      // Construct payload matching backend user model
      const payload = {
        username: formData.username,
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        dateOfBirth: new Date(formData.dateOfBirth),
        avatar: formData.avatar || undefined,
      };

      // Send registration request to backend
      await authApi.post("/register", payload, {
        headers: { "Content-Type": "application/json" },
      });

      // Navigate to login page on success
      navigate(RoutePath.LOGIN);

      // Reset form data
      setFormData({
        username: "",
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        dateOfBirth: "",
        avatar: "",
      });
    } catch (err: any) {
      // Handle API errors
      if (err.response?.data?.type === "entity.too.large") {
        alert("Upload failed: Image exceeds backend size limit (100KB).");
      } else {
        const { message } = handleAxiosError(err);
        setError(message);
        alert(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white bg-opacity-80 backdrop-blur-md rounded-2xl shadow-lg p-8 max-w-md w-full">
      {/* Title */}
      <h1 className="text-4xl text-center text-blue-400 font-bold mb-6">
        PlanBro?
      </h1>

      {/* Display error message if any */}
      {error && (
        <div className="mb-6 p-3 text-red-500 text-center bg-red-50 rounded-lg">
          {error}
        </div>
      )}

      {/* Registration form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Avatar upload field */}
        <AvatarUpload
          avatar={formData.avatar}
          handleAvatarChange={handleAvatarChange}
        />

        {/* Render input fields dynamically */}
        {fields.map((field) => (
          <TextInput
            key={field.id}
            id={field.id}
            label={field.label}
            type={field.type}
            value={formData[field.id as keyof typeof formData]}
            onChange={handleChange}
            error={errors[field.id as keyof ValidationErrors]}
          />
        ))}

        {/* Submit button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 rounded-lg transition mt-4 ${
            isLoading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {isLoading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      {/* Link to login page */}
      <p className="text-center text-sm text-gray-600 mt-6">
        Already have an account?{" "}
        <a
          onClick={() => navigate(RoutePath.LOGIN)}
          className="text-blue-500 hover:underline cursor-pointer"
        >
          Login here
        </a>
      </p>
    </div>
  );
}

import { useDispatch } from "react-redux";
import { logout } from "@/redux/slices/authSlice"; // adjust path to your slice
import Cookies from "js-cookie"; // only if you're using cookies
import { authApi } from "@/constants/api";
import { navigate } from "@/helpers/navigate";
import { FiLogOut } from "react-icons/fi";

export default function LogoutButton() {
    const dispatch = useDispatch();

    const handleLogout = async () => {
        try {
            await authApi.post("/logout", {}, { withCredentials: true });
            dispatch(logout());
            Cookies.remove("accessToken"); // If stored in cookies
            localStorage.removeItem("accessToken"); // If using localStorage
            // Redirect to login page
            navigate("/login");
        } catch (error) {
            console.error("Logout error:", error);
            // Even if API fails, still clear client-side state
            dispatch(logout());
            Cookies.remove("accessToken");
            localStorage.removeItem("accessToken");
            navigate("/login");
        }
    };

    return (
        <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
            <FiLogOut />
        </button>
    );
}

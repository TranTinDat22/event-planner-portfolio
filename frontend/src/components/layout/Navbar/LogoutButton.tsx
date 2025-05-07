import { useDispatch } from "react-redux";
import { logout as logoutAction } from "../../../store/authSlice"; // adjust path to your slice
import Cookies from "js-cookie"; // only if you're using cookies
import { authApi } from "../../../constants/api";
import { navigate } from "../../../helpers/navigate";
import { FiLogOut } from "react-icons/fi";

export default function LogoutButton() {
    const dispatch = useDispatch();

    const handleLogout = () => {
        // Clear auth state
        dispatch(logoutAction());

        // Optional: clear cookies or localStorage
        Cookies.remove("accessToken"); // If stored in cookies
        localStorage.removeItem("accessToken"); // If using localStorage
        try {
            // Delete cookies from backend using logout api
            const response = authApi.get("/logout", { withCredentials: true });
            console.log(response); // Console log user's details to check
        } catch (err) {
            console.log(err);
        }

        // Redirect to login page
        navigate("/login");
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

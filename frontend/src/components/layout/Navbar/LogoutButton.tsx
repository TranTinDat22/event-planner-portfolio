import { useDispatch } from 'react-redux';
import { logout as logoutAction } from '@/redux/slices/authSlice'; // adjust path to your slice
import Cookies from 'js-cookie'; // only if you"re using cookies
import { authApi } from '@/constants/api';
import { navigate } from '@/helpers/navigate';
import { FiLogOut } from 'react-icons/fi';
import { RoutePath } from '@/constants/route.constants';

export default function LogoutButton() {
  const dispatch = useDispatch();

  const handleLogout = () => {
    // Clear auth state
    dispatch(logoutAction());

    // Optional: clear cookies or localStorage
    Cookies.remove('accessToken'); // If stored in cookies
    localStorage.removeItem('accessToken'); // If using localStorage
    try {
      // Delete cookies from backend using logout api
      const response = authApi.post('/logout', { withCredentials: true });
      console.log(response); // Console log user"s details to check
    } catch (err) {
      console.log(err);
    }

    // Redirect to login page
    navigate(RoutePath.LOGIN);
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

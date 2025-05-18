import { useDispatch } from 'react-redux';
import { logout as logoutAction } from '@/redux/slices/authSlice'; // adjust path to your slice
import Cookies from 'js-cookie'; // only if you"re using cookies
import { authApi, sessionApi } from '@/constants/api';
import { navigate } from '@/helpers/navigate';
import { FiLogOut } from 'react-icons/fi';
import { RoutePath } from '@/constants/route.constants';
import handleAxiosError from '@/errors/axiosErrors';

export default function LogoutButton() {
  const dispatch = useDispatch();

  const handleLogout = async () => {
    // Clear auth state
    dispatch(logoutAction());

    // Optional: clear cookies or localStorage
    Cookies.remove('accessToken'); // If stored in cookies
    localStorage.removeItem('accessToken'); // If using localStorage
    try {
      // Delete session storage
      sessionStorage.removeItem('user');
      await sessionApi.delete('/delete-session');

      // Delete cookies from backend using logout api
      await authApi.post('/logout', { withCredentials: true });
    } catch (err) {
      const { message } = handleAxiosError(err);
      alert(message);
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

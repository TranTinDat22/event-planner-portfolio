import { useEffect, useState } from 'react';
import { useAppSelector } from '../../hooks/useAuth';
import { discussionApi } from '../../constants/api';
import { isAxiosError } from 'axios';
import { getUserId } from '../../store/authSlice';
import { useNavigate } from 'react-router-dom';

// Interface Discussion
interface Discussion {
  _id: string;
  title: string;
  content?: string;
  event_id: string;
  organizer_id: string;
  created_at: Date;
  is_locked: boolean;
}

export default function Discussion() {
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Get user data from Redux store
  const userId = useAppSelector(getUserId); // Get user ID from Redux store

  // Fetch discussions from the backend
  const fetchDiscussions = async () => {
    try {

      setLoading(true);
      const response = await discussionApi.get(
        `/organizer/${userId}`, // Fetch discussions for the logged-in user
        {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true, // Include credentials for cookies
        }
      );

      console.log(response.data); // Log the response data for debugging
      setDiscussions(response.data);

      if(response.data.length === 0) {
        setError('No discussions found for this organizer.'); // Set error message if no discussions are found
        navigate('/'); // Redirect to an error page for no discussions
      }

    } catch (err) {
      if (isAxiosError(err)) {
        const backendMessage = err.response?.data?.message; // Retrieve backend error message
        setError(backendMessage || 'Login failed. Please try again.'); // Display the message
      }
    } finally {
      setLoading(false); // Stop loading indicator
    }
  };

  useEffect(() => {
    if (!userId) {
      navigate('/login'); // or '/unauthorized'
      return;
    }
    fetchDiscussions();
  }, [userId]);
  

  return (
    <div className="flex h-screen bg-[#e9f8fc] font-sans">
      {/* Sidebar */}
      <div className="w-1/4 p-4 border-r overflow-y-auto bg-white">
        <h2 className="text-xl font-semibold mb-4 text-[#00a0c6]">
          Discussions
        </h2>
        {discussions.map((d) => (
          <div
            key={d._id}
            onClick={() => navigate(`/discussion/${d._id}`)} // Navigate to the discussion page on click
            className={`cursor-pointer border p-3 rounded mb-2 ${
              d.is_locked ? 'bg-[#d0f0ff]' : 'hover:bg-[#f0faff]'
            }`}
          >
            <p className="font-medium">{d.title}</p>
            <p className="text-xs text-gray-600">
              {new Date(d.created_at).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

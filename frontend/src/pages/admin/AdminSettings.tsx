import { useEffect, useState } from 'react';
import { settingsApi } from '@/constants/api';
import handleAxiosError from '@/errors/axiosErrors';

export const AdminSettings = () => {
  // Set default values using useStates
  const [maxEventsPerUser, setMaxEventsPerUser] = useState(0);
  const [maxInvitationsPerEvent, setMaxInvitationsPerEvent] = useState(0);
  const [allowPublicEvents, setAllowPublicEvents] = useState(true);
  const [allowPrivateEvents, setAllowPrivateEvents] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch initial settings from the server
  useEffect(() => {
    settingsApi
      .get('/') // Fetch API, get data
      .then(({ data }) => {
        // Set the data to the states
        setMaxEventsPerUser(data.maxEventsPerUser);
        setMaxInvitationsPerEvent(data.maxInvitationsPerEvent);
        setAllowPublicEvents(data.allowPublicEvents);
        setAllowPrivateEvents(data.allowPrivateEvents);
      })
      .catch((err: any) => {
        // Any errors popping up will be handled
        const { message } = handleAxiosError(err);
        setError(message);
      });
  }, []);

  // Error handling and alert
  useEffect(() => {
    if (error) {
      // If error is set, automatically alert
      alert(error);
    }
  }, [error]);

  // Update settings function
  const updateSetting = async (key: string, value: number | boolean) => {
    try {
      await settingsApi.put(`/${key}`, { value });
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      setError(message);
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center bg-gray-50">
      <div className="p-6 max-w-4xl w-full space-y-8 border-2 border-gray-200 rounded-lg drop-shadow-md">
        <h2 className="text-2xl font-bold text-gray-800">Global Settings</h2>

        {/* Max Events & Invitations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max Events Per User
            </label>
            <input
              type="number"
              value={maxEventsPerUser}
              onChange={(e) => setMaxEventsPerUser(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max Invitations Per Event
            </label>
            <input
              type="number"
              value={maxInvitationsPerEvent}
              onChange={(e) =>
                setMaxInvitationsPerEvent(Number(e.target.value))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Public / Private Toggles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center justify-between p-4 border rounded-lg shadow-sm">
            <span className="text-gray-700 font-medium">
              Allow Public Events
            </span>
            <input
              type="checkbox"
              checked={allowPublicEvents}
              onChange={(e) => {
                setAllowPublicEvents(e.target.checked);
                updateSetting('allow-public', e.target.checked); // Fixed
              }}
              className="h-5 w-5"
            />
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg shadow-sm">
            <span className="text-gray-700 font-medium">
              Allow Private Events
            </span>
            <input
              type="checkbox"
              checked={allowPrivateEvents}
              onChange={(e) => {
                setAllowPrivateEvents(e.target.checked);
                updateSetting('allow-private', e.target.checked); // Fixed
              }}
              className="h-5 w-5"
            />
          </div>
        </div>

        {/* Save settings button */}
        <button
          onClick={() => {
            updateSetting('max-events', maxEventsPerUser);
            updateSetting('max-invitations', maxInvitationsPerEvent);
          }}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded hover:cursor-pointer transition duration-200"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
};

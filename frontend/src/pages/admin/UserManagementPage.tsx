import React, { useEffect, useState } from "react";
import { settingsApi, userApi } from "@/constants/api";
import { UserManagement as User } from "@/types/userTypes";

// User management admin page component
export default function UserManagementPage() {
  // State for all users
  const [users, setUsers] = useState<User[]>([]);
  // State for disabled user IDs
  const [disabledUsers, setDisabledUsers] = useState<Set<string>>(new Set());
  // Loading state
  const [loading, setLoading] = useState(true);

  // Fetch users and disabled accounts on mount
  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch all users and disabled user IDs in parallel
        const [userRes, disabledRes] = await Promise.all([
          userApi.get("/all"),
          settingsApi.get("/disabled-users"),
        ]);
        setUsers(userRes.data);
        setDisabledUsers(new Set(disabledRes.data.disabledAccounts));
      } catch (err) {
        console.error("Failed to fetch user data", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Toggle account status (enable/disable) for a user
  const toggleAccountStatus = async (userId: string) => {
    const isDisabled = disabledUsers.has(userId);
    try {
      if (isDisabled) {
        // Enable account
        await settingsApi.patch(`/enable-account/${userId}`);
        setDisabledUsers((prev) => {
          const newSet = new Set(prev);
          newSet.delete(userId);
          return newSet;
        });
      } else {
        // Disable account
        await settingsApi.patch(`/disable-account/${userId}`);
        setDisabledUsers((prev) => new Set(prev).add(userId));
      }
    } catch (err) {
      console.error("Failed to update account status", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-6 text-gray-800">
        User Management
      </h1>

      {/* Show loading, empty, or user table states */}
      {loading ? (
        <p className="text-gray-600">Loading users...</p>
      ) : users.length === 0 ? (
        <p className="text-gray-500">No users found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow-md border border-gray-200">
          <table className="min-w-full bg-white text-sm">
            <thead className="bg-blue-100 text-gray-700 text-left">
              <tr>
                {[
                  "Username",
                  "Email",
                  "Date of Birth",
                  "Action",
                ].map((header) => (
                  <th
                    key={header}
                    className="p-4 border-b font-semibold"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const isDisabled = disabledUsers.has(user._id);
                // Format date of birth or show N/A
                const formattedDob = user.dateOfBirth
                  ? new Date(
                      user.dateOfBirth
                    ).toLocaleDateString()
                  : "N/A";

                return (
                  <tr
                    key={user._id}
                    className="hover:bg-gray-50"
                  >
                    <td className="p-4 border-b">
                      {user.username}
                    </td>
                    <td className="p-4 border-b">
                      {user.email}
                    </td>
                    <td className="p-4 border-b">
                      {formattedDob}
                    </td>
                    <td className="p-4 border-b">
                      {/* Enable/Disable button */}
                      <button
                        onClick={() =>
                          toggleAccountStatus(
                            user._id
                          )
                        }
                        className={`px-4 py-1 rounded-md text-white transition-colors duration-200 ${
                          isDisabled
                            ? "bg-green-500 hover:bg-green-600"
                            : "bg-red-500 hover:bg-red-600"
                        }`}
                      >
                        {isDisabled
                          ? "Enable"
                          : "Disable"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

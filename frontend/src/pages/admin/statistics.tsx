import React, { useState } from 'react';

type User = {
  id: number;
  name: string;
  status: 'Enabled' | 'Disabled';
};

const fakeUsers: User[] = [
  { id: 1, name: 'Alice Johnson', status: 'Enabled' },
  { id: 2, name: 'Bob Smith', status: 'Disabled' },
  { id: 3, name: 'Charlie Davis', status: 'Enabled' },
];

export function UserManagementPage() {
  const [tab, setTab] = useState<'overview' | 'insights'>('overview');
  const [users, setUsers] = useState<User[]>(fakeUsers);

  const handleStatusChange = (id: number, newStatus: 'Enabled' | 'Disabled') => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, status: newStatus } : user))
    );
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">User Management</h1>

      {/* Tabs */}
      <div className="flex space-x-4 border-b">
        <button
          className={`pb-2 ${tab === 'overview' ? 'border-b-2 border-blue-500 font-semibold' : 'text-gray-500'}`}
          onClick={() => setTab('overview')}
        >
          Overview
        </button>
        <button
          className={`pb-2 ${tab === 'insights' ? 'border-b-2 border-blue-500 font-semibold' : 'text-gray-500'}`}
          onClick={() => setTab('insights')}
        >
          Insights
        </button>
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3">User Name</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t">
                  <td className="p-3">{user.name}</td>
                  <td className="p-3">{user.status}</td>
                  <td className="p-3">
                    <select
                      value={user.status}
                      onChange={(e) => handleStatusChange(user.id, e.target.value as 'Enabled' | 'Disabled')}
                      className="border rounded p-1"
                    >
                      <option value="Enabled">Enable</option>
                      <option value="Disabled">Disable</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Insights Tab */}
      {tab === 'insights' && (
        <div className="space-y-6">
          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white shadow rounded p-4 text-center">
              <div className="text-xl font-bold">120</div>
              <div className="text-gray-500">Total Users</div>
            </div>
            <div className="bg-white shadow rounded p-4 text-center">
              <div className="text-xl font-bold">68%</div>
              <div className="text-gray-500">Active Rate</div>
            </div>
            <div className="bg-white shadow rounded p-4 text-center">
              <div className="text-xl font-bold">35.7</div>
              <div className="text-gray-500">Avg. Logins / Month</div>
            </div>
          </div>

          {/* Fake Graphs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Bar Chart */}
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm font-semibold mb-2">User Growth</div>
              <div className="flex items-end h-32 space-x-2">
                {[40, 60, 80, 100, 50, 70].map((height, i) => (
                  <div
                    key={i}
                    className="bg-blue-500 w-6 rounded"
                    style={{ height: `${height}%` }}
                    title={`Month ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Line-like Chart (SVG) */}
            <div className="bg-white p-4 rounded shadow relative">
              <div className="text-sm font-semibold mb-2">Login Trends</div>
              <div className="h-32">
                <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="w-full h-full">
                  <polyline
                    fill="none"
                    stroke="#4B5563"
                    strokeWidth="2"
                    points="0,30 20,20 40,25 60,10 80,15 100,5"
                  />
                </svg>
              </div>
            </div>

            {/* Donut Chart */}
            <div className="col-span-1 md:col-span-2 bg-white p-4 rounded shadow text-center">
              <div className="text-sm font-semibold mb-2">Activity Breakdown</div>
              <div className="relative w-24 h-24 mx-auto">
                <div className="w-full h-full rounded-full bg-gradient-to-tr from-green-400 to-green-600" />
                <div className="absolute inset-2 bg-white rounded-full" />
                <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-700">
                  68%
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

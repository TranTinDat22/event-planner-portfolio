export default function FormLogin() {
  return (
    <div className="bg-white bg-opacity-80 backdrop-blur-md rounded-2xl shadow-lg p-8 max-w-md w-full">
      {/* Logo */}
      <h1 className="text-4xl text-center text-blue-400 font-bold mb-6">
        PlanBro?
      </h1>

      {/* Form */}
      <form className="space-y-6">
        <div>
          <label htmlFor="username" className="block text-blue-500 mb-1">
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="Enter username"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-blue-500 mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter password"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 rounded-lg transition"
        >
          Sign In
        </button>
      </form>

      {/* Links */}
      <div className="flex justify-between text-sm text-blue-500 mt-4">
        <a href="#" className="hover:underline">
          Forgot password?
        </a>
      </div>

      {/* Register line */}
      <p className="text-center text-sm text-gray-600 mt-6">
        Don’t have an account?{' '}
        <a href="#" className="text-blue-500 hover:underline">
          Register here
        </a>
      </p>
    </div>
  );
}

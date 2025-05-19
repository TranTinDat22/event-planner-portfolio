interface LoginMainFormProps {
    isLoading: boolean; // Loading state
    setEmail: (email: string) => void; // Function to set email
    setPassword: (password: string) => void; // Function to set password
    handleSubmit: (e: React.FormEvent) => void; // Function to handle form submission
}

const LoginMainForm = ({
    isLoading,
    setEmail,
    setPassword,
    handleSubmit,
}: LoginMainFormProps) => {
    return (
        <form
            onSubmit={handleSubmit} // Handle form submission
            className="space-y-6"
        >
            <div>
                <label htmlFor="email" className="block text-blue-500 mb-1">
                    Email
                </label>
                <input
                    id="email"
                    type="text"
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                    onChange={(e) => setEmail(e.target.value)} // Update email state on input change
                    required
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
                    onChange={(e) => setPassword(e.target.value)} // Update password state on input change
                    required
                />
            </div>

            <button
                type="submit"
                disabled={isLoading} // Disable button if loading
                className={`w-full bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 rounded-lg transition
            ${
                isLoading ? "opacity-50 cursor-not-allowed" : "" // Disable button if loading
            }`}
            >
                {isLoading ? "Signing in..." : "Sign in"}
            </button>
        </form>
    );
};

export default LoginMainForm;

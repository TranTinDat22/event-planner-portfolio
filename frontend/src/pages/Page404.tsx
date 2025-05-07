import { Link } from "react-router-dom";

export default function Page404() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-[#00B4D8] to-[#CAF0F8] flex items-center justify-center px-4 sm:px-6 lg:px-8">
            <div className="max-w-lg w-full space-y-8 text-center">
                <div className="space-y-4">
                    <h1 className="text-8xl sm:text-9xl md:text-10xl lg:text-[12rem] font-extrabold text-[#003366] animate-pulse">
                        404
                    </h1>
                    <h2 className="text-4xl sm:text-5xl font-semibold text-[#003366]">
                        Page Not Found
                    </h2>
                    <p className="text-xl sm:text-2xl text-[#003366]">
                        Oops! The page you are looking for doesn't exist or has
                        been moved.
                    </p>
                </div>
                <div className="mt-10">
                    <Link
                        to="/"
                        className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-semibold rounded-lg text-white bg-[#00B4D8] hover:bg-[#80D9EB] focus:outline-none focus:ring-4 focus:ring-[#00B4D8] focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105"
                    >
                        Return Home
                    </Link>
                </div>
            </div>
        </div>
    );
}

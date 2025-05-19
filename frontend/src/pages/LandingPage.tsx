import React from "react";
import Logo from "@/components/layout/Navbar/Logo";
import landingpage1 from "../assets/landingpage1.jpg";
import landingpage2 from "../assets/landingpage2.jpg";
import landingpage3 from "../assets/landingpage3.jpeg";
import { navigate } from '@/helpers/navigate';
import { RoutePath } from '@/constants/route.constants';

export default function LandingPage() {
    const handelClickLogin = () => {
        navigate (RoutePath.LOGIN);
    }
    const handelClickSignUp = () => {
        navigate (RoutePath.REGISTER);
    }
  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] font-sans">
      <header className="flex justify-between items-center px-10 py-6 shadow-md">
        <div className="flex items-center gap-3">
          <Logo />
        </div>
        {/* <nav className="flex gap-6 text-sm font-medium">
          <a href="#" className="text-[#00B9E8]">Home</a>
          <a href="#">Sign In</a>
          <a href="#">Sign Up</a>
        </nav> */}
        <button onClick= {handelClickLogin} className="bg-[#007EA7] text-white px-4 py-2 rounded-md hover:bg-[#006F96]">
          Sign In
        </button>
      </header>

      <main className="flex flex-col md:flex-row items-center justify-between px-20 py-16 gap-10">
        <div className="max-w-lg">
          <h1 className="text-7xl font-bold text-[#00B9E8] leading-tight">
            Plan your <br />
            perfect day <br />
            with <span className="text-[#007EA7]">PlanBro</span>
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Stay on track and stress-free with a fun, modern planner that helps
            you manage your daily goals and tasks with ease.
          </p>
          <button onClick= {handelClickSignUp} className="mt-6 bg-[#007EA7] text-white px-6 py-3 text-lg rounded-lg shadow hover:bg-[#006F96]">
            Get Started
          </button>
        </div>

      <div className="relative w-full max-w-xl h-[300px] bottom-40 left-0">
          <img
            src={landingpage2}
            alt="Background preview"
            className="absolute top-32 left-32 w-[350px] rounded-xl shadow-lg z-0"
          />
          <img
            src={landingpage3}
            alt="Foreground preview"
            className="absolute top-10 left-0 w-[300px] rounded-xl shadow-2xl z-10"
          />
          <img
            src={landingpage1}
            alt="Foreground preview"
            className="absolute top-[200px] bottom-10 left-70 w-[350px] rounded-xl shadow-2xl z-10"
          />
        </div>
      </main>

      <footer className="text-center text-sm text-gray-500 py-6">
        © {new Date().getFullYear()} PlanBro. All rights reserved.
      </footer>
    </div>
  );
}

import React from "react";
import Logo from "@/components/layout/Navbar/Logo";
import landingpage1 from "../assets/landingpage1.jpg";
import landingpage2 from "../assets/landingpage2.jpg";
import landingpage3 from "../assets/landingpage3.jpeg";
import { navigate } from "@/helpers/navigate";
import { RoutePath } from "@/constants/route.constants";

export default function LandingPage() {
  const handelClickLogin = () => {
    navigate(RoutePath.LOGIN);
  };
  const handelClickSignUp = () => {
    navigate(RoutePath.REGISTER);
  };

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] font-sans flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center px-6 md:px-10 py-6 shadow-md">
        <div className="flex items-center gap-3">
          <Logo />
        </div>
        <button
          onClick={handelClickLogin}
          className="bg-[#007EA7] text-white px-4 py-2 rounded-md hover:bg-[#006F96]"
        >
          Sign In
        </button>
      </header>

      {/* Main Content */}
      <main className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-10 gap-10 flex-grow">
        {/* Left Text Content */}
        <div className="max-w-xl text-center md:text-left">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#00B9E8] leading-tight">
            Plan your <br />
            perfect day <br />
            with <span className="text-[#007EA7]">PlanBro</span>
          </h1>
          <p className="text-gray-600 mt-4 text-base md:text-lg">
            From all-out party to webinar and meetings, plan your events with your 
            friends, coleagues and family with ease
          </p>
          <button
            onClick={handelClickSignUp}
            className="mt-6 bg-[#007EA7] text-white px-6 py-3 text-lg rounded-lg shadow hover:bg-[#006F96]"
          >
            Get Started
          </button>
        </div>

        {/* Image Block */}
        <div className="relative w-full max-w-3xl h-[500px] ml-6 md:ml-20">
          <img
            src={landingpage2}
            alt="Background preview"
            className="absolute top-24 left-10 w-[200px] md:w-[300px] lg:w-[350px] rounded-xl shadow-lg z-0"
          />
          <img
            src={landingpage3}
            alt="Middle preview"
            className="absolute top-0 right-10 w-[180px] md:w-[250px] lg:w-[300px] rounded-xl shadow-2xl z-10"
          />
          <img
            src={landingpage1}
            alt="Front preview"
            className="absolute top-[260px] left-40 w-[200px] md:w-[300px] lg:w-[350px] rounded-xl shadow-2xl z-10"
          />
        </div>
      </main>
    </div>
  );
}

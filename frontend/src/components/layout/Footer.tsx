import React from 'react';

const Footer = () => {
  return (
    <>
      {/* Footer */}
      <footer className="bg-cyan-400 py-6 mt-auto">
        <div className="max-w-7xl mx-auto text-gray-800 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 px-6 text-center">
          <div>
            <h3 className="font-bold text-xl text-white">PlanBro?</h3>
            <p className="text-white text-sm">
              Event Planning & Management System
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white">Main</h4>
            <ul className="space-y-1 text-white text-sm">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Manage Events</a>
              </li>
              <li>
                <a href="#">Invitations</a>
              </li>
              <li>
                <a href="#">Discussion Board</a>
              </li>
              <li>
                <a href="#">Notifications</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">Pages</h4>
            <ul className="space-y-1 text-white text-sm">
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">Terms & Conditions</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">Utilities</h4>
            <ul className="space-y-1 text-white text-sm">
              <li>
                <a href="#">Style Guide</a>
              </li>
              <li>
                <a href="#">Instructions</a>
              </li>
              <li>
                <a href="#">Licenses</a>
              </li>
              <li>
                <a href="#">Changelog</a>
              </li>
            </ul>
          </div>
          {/* Optional: Add 5th column or leave blank to space out evenly on lg screens */}
          <div className="hidden lg:block"></div>
        </div>
        <div className="mt-4 text-center text-white text-xs px-4">
          © 2024 Cleaners, All Rights Reserved. Powered By Webflow Built By Rick
          Mummery
        </div>
      </footer>
    </>
  );
};

export default Footer;

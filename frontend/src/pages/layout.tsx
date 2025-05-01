import { Outlet } from 'react-router-dom';
import LogoutButton from '../components/LogoutButton';

const Layout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen">
      <header className="bg-gray-800 text-white p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl">Your App</h1>
          <LogoutButton />
        </div>
      </header>

      <main className="flex-grow">
        <Outlet /> {/* Render nested route content here */}
      </main>
    </div>
  );
};

export default Layout;

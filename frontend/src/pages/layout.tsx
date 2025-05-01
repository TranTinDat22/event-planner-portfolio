import { Outlet } from 'react-router-dom';
import LogoutButton from '../components/LogoutButton';
import NavBar from '../components/navbar/NavBar';

const Layout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen">
      <NavBar>
        <LogoutButton />
      </NavBar>

      <main className="flex-grow">
        <Outlet /> {/* Render nested route content here */}
      </main>
    </div>
  );
};

export default Layout;

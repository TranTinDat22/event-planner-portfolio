// LayoutWithoutFooter.tsx
import { Outlet } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar/Navbar';

const LayoutWithoutFooter = () => {
  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <main className="flex-grow flex items-center justify-center bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
};

export default LayoutWithoutFooter;

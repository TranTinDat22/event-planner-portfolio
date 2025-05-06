import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/navbar/Navbar";
import Footer from "../components/layout/Footer";

const Layout: React.FC = () => {
    return (
        <div className="flex flex-col h-screen">
            <Navbar />

            <main className="flex-grow">
                <Outlet /> {/* Render nested route content here */}
            </main>

            <Footer />
        </div>
    );
};

export default Layout;

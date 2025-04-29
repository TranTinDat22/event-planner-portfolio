import WelcomeBanner from "./components/common/Banner_Welcome";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Page404 from "@/pages/Page404";
import TestPage from "@/pages/TestPage";

function App() {
    return (
        // <TestPage />
        <Provider store={store}>
            <BrowserRouter>
                {/* <Routes>
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <>
                                    <WelcomeBanner />
                                </>
                            }
                        />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                    </Routes>

                    <Route path="*" element={<Page404 />} />
                </Routes> */}
            </BrowserRouter>
        </Provider>
    );
}

export default App;

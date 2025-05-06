import { Route, Routes, useNavigate } from "react-router-dom";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import WelcomeBanner from "./components/layout/Banner";
import { Provider } from "react-redux";
import { store } from "./store";
import EventForm from "./components/event/CreateEvent/EventForm";
import MyEventsPage from "./components/event/MyEvent/MyEventPage";
import EventView from "./components/event/CreateEvent/EventView";
import ProfilePage from "./components/user/ProfilePage";
import Layout from "./pages/layout";
import MockDiscussion from "./pages/discussions/mockDiscussion";
import Discussion from "./pages/discussions/discussion";
import EventDetails from "./pages/events/EventDetails";
import { setNavigate } from "./helpers/navigate";
import Navbar from "./components/layout/navbar/Navbar";

function App() {
    // A global navigate access point
    // const navigate = useNavigate();
    // setNavigate(navigate);

    console.log("fine");
    return (
        <Provider store={store}>
            <Navbar />

            {/* <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Layout />}>
                    <Route path="/" element={<WelcomeBanner />} />
                    <Route
                        path="/mockdiscussion"
                        element={<MockDiscussion />}
                    />
                    <Route path="/discussions" element={<Discussion />} />
                    <Route path="/Profile" element={<ProfilePage />} />
                    <Route path="/EventForm" element={<EventForm />} />
                    <Route path="/MyEvent" element={<MyEventsPage />} />
                    <Route
                        path="/EventForm/EventView/:id"
                        element={<EventView />}
                    />
                </Route>
                <Route path="/register" element={<Register />} />
                <Route path="/event/:id/details" element={<EventDetails />} />
            </Routes> */}
        </Provider>
    );
}

export default App;

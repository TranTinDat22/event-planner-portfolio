import { Route, Routes, useNavigate } from "react-router-dom";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import EventForm from "@/components/event/CreateEvent/EventForm";
import MyEventsPage from "@/components/event/MyEvent/MyEventPage";
import EventView from "@/components/event/CreateEvent/EventView";
import ProfilePage from "@/components/user/ProfilePage";
import Layout from "@/pages/layout";
import LayoutWithoutFooter from "@/pages/LayoutWithoutFooter";
import MockDiscussion from "@/pages/discussions/mockDiscussion";
import Discussion from "@/pages/discussions/discussion";
import EventDetails from "@/pages/events/EventDetails";
import InvitationTestPage from "@/components/invitation and notification/testInvitationPage";
import NotificationPage from "./components/invitation and notification/NotificationPage";
import Homepage from "@/pages/dashboard/Homepage";
import { setNavigate } from "@/helpers/navigate";
// import InvitationCard from "@/pages/dashboard/InvitationCard";
// import WelcomeBanner from "@/components/layout/WelcomeBanner";
import { AdminSettings } from "@/pages/admin/AdminSettings";
import { RoutePath } from "@/constants/route.constants";
import UserManagementPage from "@/components/user/UserManagementPage";
import EventManagementPage from "@/components/eventManagment/EventManagementPage";
// const AdminDashboard = () => <div>Admin Dashboard</div>;
// const UserManagementPage = () => <div>User Management</div>;
// const AdminEventManagementPage = () => <div>Event Management</div>;
const InvitationManagement = () => <div>Invitation Management</div>;
const NotificationManagement = () => <div>Notification Management</div>;
function App() {
    const navigate = useNavigate();
    setNavigate(navigate);

    return (
        <Provider store={store}>
            <Routes>
                {/* Public/Auth Pages */}
                <Route path={RoutePath.LOGIN} element={<Login />} />
                <Route path={RoutePath.REGISTER} element={<Register />} />
                <Route
                    path={RoutePath.EVENT_DETAILS}
                    element={<EventDetails />}
                />

                {/* Layout shared by both USER & ADMIN */}
                <Route path="/" element={<Layout />}>
                    {/* --- USER ROUTES --- */}
                    <Route path={RoutePath.DASHBOARD} element={<Homepage />} />
                    <Route path={RoutePath.EVENTS} element={<MyEventsPage />} />
                    <Route
                        path={RoutePath.INVITATIONS}
                        element={<InvitationTestPage/>}
                    />
                    <Route
                        path={RoutePath.NOTIFICATIONS}
                        element={<NotificationPage/>}
                    />
                    <Route path={RoutePath.PROFILE} element={<ProfilePage />} />
                    <Route
                        path={RoutePath.EVENT_FORM}
                        element={<EventForm />}
                    />
                    <Route
                        path={RoutePath.EVENT_VIEW}
                        element={<EventView />}
                    />

                    {/* --- ADMIN ROUTES --- */}
                    <Route
                        path={RoutePath.USER_MANAGEMENT}
                        element={<UserManagementPage />}
                    />
                    <Route
                        path={RoutePath.EVENT_MANAGEMENT}
                        element={<EventManagementPage />}
                    />
                    <Route
                        path={RoutePath.ADMIN_INVITATIONS}
                        element={<InvitationManagement />}
                    />
                    <Route
                        path={RoutePath.ADMIN_NOTIFICATIONS}
                        element={<NotificationManagement />}
                    />
                    <Route
                        path={RoutePath.ADMIN_SETTINGS}
                        element={<AdminSettings />}
                    />
                </Route>

                {/* Pages without footer (shared layout without footer) */}
                <Route element={<LayoutWithoutFooter />}>
                    <Route
                        path={RoutePath.DISCUSSIONS}
                        element={<Discussion />}
                    />
                    <Route
                        path={RoutePath.MOCK_DISCUSSION}
                        element={<MockDiscussion />}
                    />
                </Route>
            </Routes>
        </Provider>
    );
}

export default App;
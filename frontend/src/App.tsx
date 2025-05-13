import { Route, Routes, useNavigate } from "react-router-dom";
import Login from "@/pages/auth/login";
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
import InvitationTestPage from "@/components/invitation/testInvitationPage";
import Homepage from "@/pages/dashboard/Homepage";
import { setNavigate } from "@/helpers/navigate";
import InvitationCard from "@/pages/dashboard/InvitationCard";
import WelcomeBanner from "@/components/layout/WelcomeBanner";
import { AdminSettings } from "@/pages/admin/AdminSettings";
import AdminDashboard from "./pages/admin/statistics/Dashboard";

// const AdminDashboard = () => <div>Admin Dashboard</div>;
const UserManagementPage = () => <div>User Management</div>;
const AdminEventManagementPage = () => <div>Event Management</div>;
const UserManagement = () => <div>User Management</div>;
const EventManagement = () => <div>Event Management</div>;
const InvitationManagement = () => <div>Invitation Management</div>;
const NotificationManagement = () => <div>Notification Management</div>;
function App() {
    const navigate = useNavigate();
    setNavigate(navigate);

    return (
        <Provider store={store}>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/event/:id/details" element={<EventDetails />} />

                {/* USER layout and routes */}
                <Route element={<Layout />}>
                    {" "}
                    {/* User layout with footer */}
                    <Route path="/dashboard" element={<WelcomeBanner />} />
                    <Route path="/events" element={<MyEventsPage />} />
                    <Route
                        path="/invitations"
                        element={<div>Invitations Page</div>}
                    />
                    <Route
                        path="/notifications"
                        element={<div>Notifications Page</div>}
                    />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/eventform" element={<EventForm />} />
                    <Route
                        path="/eventform/eventview/:id"
                        element={<EventView />}
                    />
                    {/* ADMIN layout and routes */}
                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboard />}
                    />
                    <Route
                        path="/admin/users"
                        element={<UserManagementPage />}
                    />
                    <Route path="/admin/events" element={<EventManagement />} />
                    <Route
                        path="/admin/invitations"
                        element={<InvitationManagement />}
                    />
                    <Route
                        path="/admin/notifications"
                        element={<NotificationManagement />}
                    />
                    <Route path="/admin/settings" element={<AdminSettings />} />
                </Route>

                {/* USER layout without footer */}
                <Route element={<LayoutWithoutFooter />}>
                    <Route path="/discussions" element={<Discussion />} />
                    <Route
                        path="/mockdiscussion"
                        element={<MockDiscussion />}
                    />
                </Route>

                {/* ADMIN layout and routes */}
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route
                    path="/eventmanagement/view"
                    element={<AdminEventManagementPage />}
                />
                <Route
                    path="/usermanagement/view"
                    element={<UserManagementPage />}
                />
                <Route
                    path="/admin/invitations"
                    element={<InvitationManagement />}
                />
                <Route
                    path="/admin/notifications"
                    element={<NotificationManagement />}
                />
                <Route path="/admin/settings" element={<AdminSettings />} />
            </Routes>
        </Provider>
    );
}

export default App;

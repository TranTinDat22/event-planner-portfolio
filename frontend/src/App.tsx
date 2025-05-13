import { Route, Routes, useNavigate } from "react-router-dom";
import Login from "@/pages/auth/login";
import Register from "@/pages/auth/register";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import EventForm from "@/components/event/CreateEvent/EventForm";
import MyEventsPage from "@/components/event/MyEvent/MyEventPage";
import EventView from "@/components/event/CreateEvent/EventView";
import ProfilePage from "@/components/user/ProfilePage";
import Layout from "@/pages/layout";
import MockDiscussion from "@/pages/discussions/mockDiscussion";
import Discussion from "@/pages/discussions/discussion";
import EventDetails from "@/pages/events/EventDetails";
import InvitationTestPage from "@/components/invitation and notification/testInvitationPage";
import NotificationPage from "./components/invitation and notification/NotificationPage";
import Homepage from "@/pages/dashboard/Homepage";
import { setNavigate } from "@/helpers/navigate";
import InvitationCard from "@/pages/dashboard/InvitationCard";
import WelcomeBanner from "@/components/layout/WelcomeBanner";
import InviteAttendeeForm from "@/components/event/InviteAttendee/InviteAttendeeForm"; 
import AdminEventManagementPage from "@/components/eventManagment/EventManagementPage" 
import UserManagementPage from "@/components/user/UserManagementPage";
import EditEventPage from "@/pages/events/EditEventPage";
import EventManagementPage from "@/components/eventManagment/EventManagementPage";


const AdminDashboard = () => <div>Admin Dashboard</div>;
const UserManagement = () => <div>User Management</div>;
const EventManagement = () => <div>Event Management</div>;
const InvitationManagement = () => <div>Invitation Management</div>;
const NotificationManagement = () => <div>Notification Management</div>;
const SettingManagement = () => <div>Settings</div>;
function App() {
    const navigate = useNavigate();
    setNavigate(navigate);

    return (
        <Provider store={store}>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/event/:id/details" element={<EventDetails />} /> 
                <Route path="/event/:id/invite" element={<InviteAttendeeForm/>}/>  
                <Route path="/event/:id/edit" element={<EditEventPage/>} />
                

                {/* USER layout and routes */}
                <Route path="/" element={<Layout />}>
                    <Route path="/dashboard" element={<WelcomeBanner />} />
                    <Route path="/events" element={<MyEventsPage />} />
                    <Route
                        path="/invitations"
                        element={<InvitationTestPage/>}
                    />
                    <Route path="/discussions" element={<Discussion />} />
                    <Route
                        path="/notifications"
                        element={<NotificationPage />}
                    />
                    <Route
                        path="/mockdiscussion"
                        element={<MockDiscussion />}
                    />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/eventform" element={<EventForm />} />
                    <Route
                        path="/eventform/eventview/:id"
                        element={<EventView />}
                    /> 
                    
                </Route>

                {/* ADMIN layout and routes */}
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/eventmanagement/view" element={<EventManagementPage/>}/>
                <Route path="/usermanagement/view" element={<UserManagementPage/>}/>
                <Route
                    path="/admin/invitations"
                    element={<InvitationManagement />}
                />
                <Route
                    path="/admin/notifications"
                    element={<NotificationPage />}
                />
                <Route path="/admin/settings" element={<SettingManagement />} />
            </Routes>
        </Provider>
    );
}

export default App;

import { Route, Routes, useNavigate } from "react-router-dom";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import EventForm from "@/components/event/CreateEvent/EventForm";
import MyEventsPage from "@/pages/events/MyEventPage";
import EventView from "@/components/event/CreateEvent/EventView";
import ProfilePage from "@/components/user/ProfilePage";
import Layout from "@/pages/layout";
import InviteAttendeeForm from "@/pages/events/InviteAttendeeForm";
import LayoutWithoutFooter from "@/pages/LayoutWithoutFooter";
import Discussion from "@/pages/discussions/discussion";
import EventDetails from "@/pages/events/EventDetails";
import MyInvitation from "@/pages/MyInvitation";
import NotificationPage from "@/pages/NotificationPage";
import Homepage from "@/pages/dashboard/Homepage";
import EditEventPage from "@/pages/events/EditEventPage";
import { setNavigate } from "@/helpers/navigate";
import { AdminSettings } from "@/pages/admin/AdminSettings";
import { RoutePath } from "@/constants/route.constants";
import UserManagementPage from "@/pages/admin/UserManagementPage";
import EventManagementPage from "@/pages/admin/EventManagementPage";
import InvitationManagement from "@/pages/admin/InvitationManagementPage";
import NotificationManagement from "@/pages/admin/NotificationManagementPage";
import StatisticManagementPage from "@/pages/admin/StatisticManagementPage";
import LandingPage from "@/pages/LandingPage";

function App() {
    const navigate = useNavigate();
    setNavigate(navigate);

    return (
        <Provider store={store}>
            <Routes>
                <Route path={RoutePath.LANDINGPAGE} element= {<LandingPage/>}/>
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
                        element={<MyInvitation />}
                    />
                    <Route
                        path={RoutePath.NOTIFICATIONS}
                        element={<NotificationPage />}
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
                    <Route
                        path={RoutePath.EVENT_INVITATIONS}
                        element={<InviteAttendeeForm />}
                    ></Route>
                    <Route
                        path={RoutePath.EVENT_EDIT}
                        element={<EditEventPage />}
                    ></Route>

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
                    <Route
                        path={RoutePath.STATISTICS}
                        element={<StatisticManagementPage />}
                    />
                </Route>

                {/* Pages without footer (shared layout without footer) */}
                <Route element={<LayoutWithoutFooter />}>
                    <Route
                        path={RoutePath.DISCUSSIONS}
                        element={<Discussion />}
                    />
                </Route>
            </Routes>
        </Provider>
    );
}

export default App;

import React, { useEffect, useState } from "react";
import WelcomeBanner from "@/components/layout/WelcomeBanner";
import { groupApi, invitationsApi } from "@/constants/api";
import { useAppSelector } from "@/hooks/useAuth";
import HomepageButtons from "@/components/dashboard/HomepageButtons";
import DatePicker from "@/components/common/DatePicker";
import { parseISO, isSameDay } from "date-fns";
import { EventType } from "@/types/eventTypes";
import { useDispatch, useSelector } from "react-redux";
import { fetchStatistics } from "@/redux/slices/statisticsSlice";
import { RootState, AppDispatch } from "@/redux/store";
import EventAnalytics from "@/components/dashboard/EventAnalytics";
import EventDashboard from "@/components/dashboard/EventDashboard";
import { InvitationHomepage as Invitation } from "@/types/invitationTypes";
import InvitationDashboard from "@/components/dashboard/InvitationDashboard";

const Homepage: React.FC = () => {
    const [events, setEvents] = useState<EventType[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const { user } = useAppSelector((state) => state.auth);
    const [limit] = useState(6);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [calendarEvents, setCalendarEvents] = useState<EventType[]>([]);
    const [invitations, setInvitations] = useState<Invitation[]>([]);
    const [loadingInvitations, setLoadingInvitations] = useState(true);
    const receiverId1 = String(user?._id);
    const userId = user?._id;
    const [attendeeStatusMap, setAttendeeStatusMap] = useState<
        Record<string, boolean>
    >({});

    const fetchInvitations = async () => {
        try {
            const res = await invitationsApi.get(`/user/${userId}`, {
                withCredentials: true,
            });
            console.log(
                "Fetched invitation:",
                res.data,
                Array.isArray(res.data)
            );
            setInvitations(res.data);
        } catch (error) {
            console.error("Failed to fetch invitations", error);
        } finally {
            setLoadingInvitations(false);
        }
    };

    useEffect(() => {
        fetchInvitations();
    }, [user]);

    useEffect(() => {
        if (!userId) return;
        groupApi
            .get(`/users/${userId}/all-events-from-groups`, {
                withCredentials: true,
            })
            .then((res) => {
                setEvents(res.data.events);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [userId]);

    // Filter on client side when date or events change
    useEffect(() => {
        if (!events.length) return;

        const filtered = events.filter((event) => {
            if (!event.date) return false;
            return isSameDay(parseISO(event.date), selectedDate);
        });

        setCalendarEvents(filtered);
    }, [selectedDate, events]);

    const handleRSVP = async (
        invitationId: string,
        decision: "accept" | "deny" // explicitly define allowed values
    ) => {
        try {
            await invitationsApi.patch(
                `/${invitationId}/${decision}`,
                {},
                { withCredentials: true }
            );
            alert(
                `You have ${
                    decision === "accept" ? "accepted" : "declined"
                } the invitation.`
            );
            fetchInvitations();
        } catch (error) {
            console.error("RSVP failed:", error);
            alert("Something went wrong while submitting your RSVP.");
        }
    };

    const dispatch = useDispatch<AppDispatch>();

    const { data } = useSelector((state: RootState) => state.statistics);

    useEffect(() => {
        dispatch(fetchStatistics());
    }, [dispatch]);

    useEffect(() => {
        if (!userId || events.length === 0) return;

        const fetchAttendeeStatuses = async () => {
            try {
                // Assuming your API accepts multiple event IDs comma separated
                const eventIds = events.map((e) => e._id).join(",");
                const response = await groupApi.get(
                    `/attendee-status?userId=${userId}&eventIds=${eventIds}`,
                    { withCredentials: true }
                );

                // Assume API returns an array of attended event IDs
                const attendedEventIds: string[] = response.data.attendedEvents;

                // Map eventId -> true/false
                const statusMap: Record<string, boolean> = {};
                events.forEach((event) => {
                    statusMap[event._id] = attendedEventIds.includes(event._id);
                });

                setAttendeeStatusMap(statusMap);
            } catch (error) {
                console.error("Failed to fetch attendee statuses", error);
            }
        };

        fetchAttendeeStatuses();
    }, [userId, events]);

    const acceptedRate =
        data.acceptedInvitations && data.totalInvitations
            ? data.acceptedInvitations / data.totalInvitations
            : 0;
    if (loading) return <div>Loading events...</div>;
    if (error) return <div className="text-red-500">Error: {error}</div>;

    return (
        <section className="homepage-container">
            <WelcomeBanner />
            {/* Events Dashboard */}
            <div className="flex flex-col justify-center items-center space-y-5 py-5 lg:space-y-10 lg:py-10">
                <EventDashboard events={events} />
                <HomepageButtons label="View All Events" />
            </div>

            {/* Invitations Dashboard */}
            <div className="flex flex-col justify-center items-center space-y-5 py-5 lg:space-y-10 lg:py-10 bg-cyan-100/20">
                <InvitationDashboard
                    loadingInvitations={loadingInvitations}
                    invitations={invitations}
                    handleRSVP={handleRSVP}
                />

                <HomepageButtons label="View All Invitations" />
            </div>

            {/* Events Calendar */}
            <div className="flex flex-col justify-center items-center space-y-5 pt-5 lg:space-y-10 lg:pt-10">
                <div className="text-center text-cyan-500 text-xl lg:text-4xl font-bold">
                    Events Calendar
                </div>
                <DatePicker
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                    calendarEvents={calendarEvents}
                />
            </div>

            <EventAnalytics
                totalEvents={data.totalEvents}
                totalInvitations={data.totalInvitations}
                acceptedRate={acceptedRate}
            />
        </section>
    );
};

export default Homepage;

import React, { useEffect, useState } from "react";
import { EventCard } from "@/components/event/EventCard/EventCard";
import WelcomeBanner from "@/components/layout/WelcomeBanner";
import InvitationCard from "./InvitationCard";
// import { Invitation } from '@/types/invitationTypes';
import { groupApi, invitationsApi, statApi } from "@/constants/api";
import { useAppSelector } from "@/hooks/useAuth";
import pageRibbon from "@/assets/Page_Ribbon.png";
import HomepageButtons from "@/pages/dashboard/HomepageButtons";
import DatePicker from "@/pages/dashboard/DatePicker";
import { parseISO, isSameDay } from "date-fns";
import { EventType } from "@/types/eventTypes";
import { StatisticsType } from "@/types/statisticsType";
import { useDispatch, useSelector } from "react-redux";
import { fetchStatistics } from "@/redux/slices/statisticsSlice";
import { RootState, AppDispatch } from "@/redux/store";
interface Invitation {
    _id: string;
    title: string;
    description: string;
    createdAt: string;
}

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
            .get(`/users/${userId}/events-from-groups`, {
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

    // const fetchStats = async () => {
    //     try {
    //         setLoadingStats(true);
    //         setErrorStats(null);

    //         const res = await statApi.get("/all", { withCredentials: true });

    //         const newStats = {
    //             totalEventsCreated:
    //                 res.data.events?.total ?? res.data.events?.length ?? 0,
    //             totalInvitationsSent: res.data.invitations?.total ?? 0,
    //             declinedRate: res.data.invitations?.declined ?? 0,
    //             acceptedRate:
    //                 res.data.invitations && res.data.invitations.total
    //                     ? res.data.invitations.accepted /
    //                       res.data.invitations.total
    //                     : 0,
    //         };

    //         setStats(newStats);
    //         console.log("Fetched stats:", newStats);
    //     } catch (error: any) {
    //         setErrorStats(error.message || "Failed to load stats");
    //     } finally {
    //         setLoadingStats(false);
    //     }
    // };

    // useEffect(() => {
    //     fetchStats();
    // }, []);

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
                <div className="text-center text-cyan-500 text-xl lg:text-4xl font-bold">
                    Events Dashboard
                </div>

                <div className="relative w-full flex justify-center z-10">
                    <img
                        src={pageRibbon}
                        alt="Decorative ribbon"
                        className="absolute z-0 -top-10 w-full pointer-events-none select-none"
                        style={{ height: "100%", objectFit: "cover" }}
                    />
                    <div className="w-full overflow-x-auto">
                        <div className="grid grid-flow-col auto-cols-max gap-6 px-3 lg:px-10 pb-4">
                            {events.map((event) => (
                                <EventCard
                                    key={event._id}
                                    event={event}
                                    isAttendee={
                                        attendeeStatusMap[event._id] || false
                                    }
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <HomepageButtons label="View All Events" />
            </div>

            {/* Invitations Dashboard */}
            <div className="flex flex-col justify-center items-center space-y-5 py-5 lg:space-y-10 lg:py-10 bg-cyan-100/20">
                <div className="text-center text-cyan-500 text-xl lg:text-4xl font-bold">
                    My Invitations
                </div>
                <div className="w-full overflow-x-auto">
                    <div className="grid grid-flow-col auto-cols-max gap-6 px-3 lg:px-10 pb-4">
                        {loadingInvitations ? (
                            <div className="p-8 text-center">
                                Loading invitations...
                            </div>
                        ) : Array.isArray(invitations) ? (
                            invitations
                                .slice(0, 10)
                                .map((invitation) => (
                                    <InvitationCard
                                        key={invitation._id}
                                        invitationId={invitation._id}
                                        onRSVPStatusChange={handleRSVP}
                                    />
                                ))
                        ) : (
                            <p className="text-red-500">
                                Invalid invitation data.
                            </p>
                        )}
                    </div>
                </div>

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

            {/* Event Analytics */}
            <div className="flex flex-col justify-center items-center space-y-5 py-5 lg:space-y-10 lg:py-10">
                <div className="text-center text-cyan-500 text-xl lg:text-4xl font-bold">
                    Events Analytics
                </div>
                <div className="w-[95vw] h-96 bg-cyan-200 rounded-[20px] flex justify-around items-center">
                    {/* Card 1: Total Events Created */}
                    <div className="w-80 h-44 bg-cyan-500 rounded-[20px] flex flex-col justify-center items-center relative">
                        <div className="text-white text-8xl font-bold font-['SF_Pro'] tracking-wide text-shadow-custom">
                            {data.totalEvents}
                        </div>
                        <div className="text-white text-2xl font-normal font-['SF_Pro'] leading-tight tracking-tight text-center">
                            Total Events Created
                        </div>
                    </div>

                    {/* Card 2: Total Invitations Sent */}
                    <div className="w-80 h-44 bg-cyan-500 rounded-[20px] flex flex-col justify-center items-center relative">
                        <div className="text-white text-8xl font-bold font-['SF_Pro'] tracking-wide text-shadow-custom">
                            {data.totalInvitations}
                        </div>
                        <div className="text-white text-2xl font-normal font-['SF_Pro'] leading-tight tracking-tight text-center">
                            Total Invitations Sent
                        </div>
                    </div>

                    {/* Card 3: Accepted */}
                    <div className="w-80 h-44 bg-cyan-500 rounded-[20px] flex flex-col justify-center items-center relative">
                        <div className="text-white text-8xl font-bold font-['SF_Pro'] tracking-wide text-shadow-custom">
                            {acceptedRate !== undefined
                                ? Math.round(acceptedRate * 100) + "%"
                                : "50%"}
                        </div>
                        <div className="text-white text-2xl font-normal font-['SF_Pro'] leading-tight tracking-tight text-center">
                            Accepted
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Homepage;

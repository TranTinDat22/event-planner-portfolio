import Banner from "@/components/layout/Banner";
import { useInviteForm } from "@/hooks/useInviteForm";
import UserInvitation from "../../components/event/UserInvitation";

// InviteAttendeeForm allows an organizer to invite a user to an event by username
const InviteAttendeeForm = () => {
    const {
        username,
        message,
        loading,
        userId,
        isSuccess,
        handleUsernameChange,
        handleSubmit,
    } = useInviteForm();

    return (
        <div className="flex flex-col items-center bg-gray-50 min-h-screen">
            {/* Banner - Navbar */}
            <Banner title="Invitations" />

            {/* Form container */}
            <div className="max-w-3xl mx-auto mt-12 bg-white shadow-lg rounded-2xl p-10 border border-gray-200">
                <h2 className="text-3xl font-semibold text-gray-800 mb-8 text-center">
                    Invite a User to Event
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <UserInvitation
                        username={username}
                        loading={loading}
                        onChange={handleUsernameChange}
                        message={!isSuccess ? message : ""}
                    />

                    {isSuccess && (
                        <p className="text-sm text-center text-green-600 font-medium">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50"
                        disabled={loading || !userId}
                    >
                        Send Invitation
                    </button>
                </form>
            </div>
        </div>
    );
};

export default InviteAttendeeForm;

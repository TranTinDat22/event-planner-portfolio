import InvitationCard from "@/components/dashboard/InvitationCard";
import { InvitationHomepage as Invitation } from "@/types/invitationTypes";

interface EventAnalyticsProps {
    loadingInvitations: boolean;
    invitations: Invitation[];
    handleRSVP: (
        invitationId: string,
        decision: "accept" | "deny"
    ) => Promise<void>;
}
const InvitationDashboard: React.FC<EventAnalyticsProps> = ({
    loadingInvitations,
    invitations,
    handleRSVP,
}) => {
    return (
        <>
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
                        <p className="text-red-500">Invalid invitation data.</p>
                    )}
                </div>
            </div>
        </>
    );
};

export default InvitationDashboard;

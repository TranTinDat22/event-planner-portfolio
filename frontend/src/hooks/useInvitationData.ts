// hooks/useInvitationData.ts
import { useEffect, useState } from "react";
import { invitationsApi, userApi } from "@/constants/api";

/**
 * Custom hook to fetch invitation data along with sender and receiver user info.
 * @param invitationId The ID of the invitation to fetch.
 * @returns Invitation data, sender info, receiver info, error state, and a setter for invitation.
 */
const useInvitationData = (invitationId: string) => {
    // State to hold the invitation object
    const [invitation, setInvitation] = useState<any>(null);
    // State to hold sender user info
    const [sender, setSender] = useState<{ name: string } | null>(null);
    // State to hold receiver user info
    const [receiver, setReceiver] = useState<{ name: string } | null>(null);
    // State to hold any error message
    const [error, setError] = useState<string | null>(null);

    // Fetch the invitation data when invitationId changes
    useEffect(() => {
        const fetchInvitation = async () => {
            try {
                const res = await invitationsApi.get(`/${invitationId}`);
                setInvitation(res.data);
            } catch (err) {
                setError("Failed to load invitation");
            }
        };

        fetchInvitation();
    }, [invitationId]);

    // Fetch sender user data when invitation's senderId is available
    useEffect(() => {
        if (!invitation?.senderId) return;
        userApi
            .get(`/id/${invitation.senderId}`)
            .then((res) => setSender(res.data))
            .catch(() => {});
    }, [invitation?.senderId]);

    // Fetch receiver user data when invitation's receiverId is available
    useEffect(() => {
        if (!invitation?.receiverId) return;
        userApi
            .get(`/id/${invitation.receiverId}`)
            .then((res) => setReceiver(res.data))
            .catch(() => {});
    }, [invitation?.receiverId]);

    // Return all relevant state and setters
    return { invitation, setInvitation, sender, receiver, error };
};

export default useInvitationData;

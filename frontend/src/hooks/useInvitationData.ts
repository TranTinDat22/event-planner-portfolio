// hooks/useInvitationData.ts
import { useEffect, useState } from "react";
import { invitationsApi, userApi } from "@/constants/api";

const useInvitationData = (invitationId: string) => {
    const [invitation, setInvitation] = useState<any>(null);
    const [sender, setSender] = useState<{ name: string } | null>(null);
    const [receiver, setReceiver] = useState<{ name: string } | null>(null);
    const [error, setError] = useState<string | null>(null);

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

    useEffect(() => {
        if (!invitation?.senderId) return;
        userApi
            .get(`/id/${invitation.senderId}`)
            .then((res) => setSender(res.data))
            .catch(() => {});
    }, [invitation?.senderId]);

    useEffect(() => {
        if (!invitation?.receiverId) return;
        userApi
            .get(`/id/${invitation.receiverId}`)
            .then((res) => setReceiver(res.data))
            .catch(() => {});
    }, [invitation?.receiverId]);

    return { invitation, setInvitation, sender, receiver, error };
};

export default useInvitationData;

import { createSlice } from "@reduxjs/toolkit";

const eventSlice = createSlice({
    name: "events",
    initialState: {
        events: [],
        invitees: [],
        rsvp: [],
    },
    reducers: {
        // createEvent: (state, action) => {
        //     state.events.push(action.payload);
        // },
        // editEvent: (state, action) => {
        //     const event = state.events.find((e) => e.id === action.payload.id);
        //     if (event) {
        //         event.details = action.payload.details;
        //     }
        // },
        // deleteEvent: (state, action) => {
        //     state.events = state.events.filter((e) => e.id !== action.payload);
        // },
        // sendInvitation: (state, action) => {
        //     state.invitees.push(action.payload);
        // },
        // rsvpEvent: (state, action) => {
        //     state.rsvp.push(action.payload);
        // },
    },
});

export const {
    // createEvent,
    // editEvent,
    // deleteEvent,
    // sendInvitation,
    // rsvpEvent,
} = eventSlice.actions;

export default eventSlice.reducer;

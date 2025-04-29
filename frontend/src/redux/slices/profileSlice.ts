import { createSlice } from "@reduxjs/toolkit";

const profileSlice = createSlice({
    name: "profile",
    initialState: {
        name: "",
        email: "",
        bio: "",
        profilePicture: "",
    },
    reducers: {
        updateProfile: (state, action) => {
            state.name = action.payload.name;
            state.email = action.payload.email;
            state.bio = action.payload.bio;
            state.profilePicture = action.payload.profilePicture;
        },
    },
});

export const { updateProfile } = profileSlice.actions;
export default profileSlice.reducer;

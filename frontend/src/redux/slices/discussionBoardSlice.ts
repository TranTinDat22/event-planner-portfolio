import { createSlice } from '@reduxjs/toolkit';

const discussionBoardSlice = createSlice({
  name: 'discussionBoard',
  initialState: {
    posts: [],
  },
  reducers: {
    // addPost: (state, action) => {
    //   state.posts.push(action.payload);
    // },
    // replyPost: (state, action) => {
    //   const post = state.posts.find(p => p.id === action.payload.postId);
    //   if (post) {
    //     post.replies.push(action.payload.reply);
    //   }
    // }
  },
});

// export const { addPost, replyPost } = discussionBoardSlice.actions;
export default discussionBoardSlice.reducer;

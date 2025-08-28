import {configureStore} from "@reduxjs/toolkit";
import fillterReducer from "@/redux/features/fillter/fillterSlice";
import ticketReducer from "@/redux/features/fillter/ticket/ticketSlice";
const store = configureStore({
  reducer: {
    fillter: fillterReducer,
    ticket: ticketReducer,
    // posts: postsReducer,
    // comments: commentsReducer,
    // users: usersReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

export default store;

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface UserState {
    userData: unknown | null;
}

const initialState: UserState = {
    userData: null
};

const userSlice = createSlice({
    name: "user",
    initialState,

    reducers: {
        setUserData: (state, action: PayloadAction<unknown | null>) => {
            state.userData = action.payload
        }
    }
});


export const { setUserData } = userSlice.actions;
export default userSlice.reducer;

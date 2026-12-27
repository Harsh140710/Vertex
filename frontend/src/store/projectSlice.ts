import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ProjectState {
    projects: unknown[];
}

const initialState: ProjectState = {
    projects: [],
};

const projectSlice = createSlice({
    name: "user",
    initialState,

    reducers: {
        setProjects: (state, action: PayloadAction<unknown[]>) => {
            state.projects = action.payload;
        },
        addNewProject: (state, action: PayloadAction<unknown[]>) => {
            state.projects.unshift(action.payload);
        },
    },
});

export const { setProjects, addNewProject } = projectSlice.actions;
export default projectSlice.reducer;

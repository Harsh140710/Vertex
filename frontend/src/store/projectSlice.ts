import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ProjectState {
    projects: Project[];
    currentProject: Project | null
}

const initialState: ProjectState = {
    projects: [],
    currentProject: null
};

const projectSlice = createSlice({
    name: "user",
    initialState,

    reducers: {
        setProjects: (state, action: PayloadAction<Project[]>) => {
            state.projects = action.payload;
        },
        setCurrentProjects: (state, action: PayloadAction<Project | null>) => {
            state.currentProject = action.payload;
        },
        addNewProject: (state, action: PayloadAction<Project>) => {
            state.projects.unshift(action.payload);
        },
        starredProject: (state, action: PayloadAction<string>) => {
            const project = state.projects.find((p) => p._id === action.payload);
            if (project) project.starred = !project.starred;
        },
        removeProject: (state, action: PayloadAction<string>) => {
            state.projects = state.projects.filter((p) => p._id !== action.payload);
        },
    },
});

export const { setProjects, setCurrentProjects, addNewProject, starredProject, removeProject } = projectSlice.actions;
export default projectSlice.reducer;

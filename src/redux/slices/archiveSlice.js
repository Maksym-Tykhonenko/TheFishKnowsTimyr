// src/redux/archiveSlice.js
import { createSlice } from '@reduxjs/toolkit';

const archiveSlice = createSlice({
    name: 'archive',
    initialState: [], // An array to store past spin results
    reducers: {
        addResultToArchive: (state, action) => {
            // action.payload should be an object: { id: string, title: string, options: string[], result: string, timestamp: number }
            state.push(action.payload);
        },
        clearArchive: (state) => {
            return []; // Clears all results
        },
        // You could add deleteResult if you want to allow individual deletions
    },
});

export const { addResultToArchive, clearArchive } = archiveSlice.actions;
export default archiveSlice.reducer;

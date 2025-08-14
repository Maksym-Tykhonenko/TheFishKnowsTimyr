// src/redux/presetsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const presetsSlice = createSlice({
    name: 'presets',
    initialState: [], // An array to store multiple presets
    reducers: {
        addPreset: (state, action) => {
            // action.payload should be a preset object: { id: string, title: string, options: string[] }
            state.push(action.payload);
        },
        updatePreset: (state, action) => {
            // action.payload should be { id: string, title: string, options: string[] }
            const { id, title, options } = action.payload;
            const existingPreset = state.find(preset => preset.id === id);
            if (existingPreset) {
                existingPreset.title = title;
                existingPreset.options = options;
            }
        },
        deletePreset: (state, action) => {
            // action.payload should be the id of the preset to delete
            return state.filter(preset => preset.id !== action.payload);
        },
        // Add more reducers if needed, e.g., loadPresets (if loading from a non-persisted source)
    },
});

export const { addPreset, updatePreset, deletePreset } = presetsSlice.actions;
export default presetsSlice.reducer;

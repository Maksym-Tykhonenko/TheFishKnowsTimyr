// src/redux/settingsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isVibrationEnabled: true, // По умолчанию вибрация включена
    isSoundEnabled: true,     // По умолчанию звук включен
};

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        toggleVibration: (state) => {
            state.isVibrationEnabled = !state.isVibrationEnabled;
        },
        toggleSound: (state) => {
            state.isSoundEnabled = !state.isSoundEnabled;
        },
        // Можно добавить редьюсеры для установки конкретного значения
        setVibration: (state, action) => {
            state.isVibrationEnabled = action.payload;
        },
        setSound: (state, action) => {
            state.isSoundEnabled = action.payload;
        },
    },
});

export const { toggleVibration, toggleSound, setVibration, setSound } = settingsSlice.actions;

export default settingsSlice.reducer;

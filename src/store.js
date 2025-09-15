import {configureStore} from '@reduxjs/toolkit';
import foodDetailsReducer from './app-features/foodDetails';

export const store = configureStore({
    reducer: {
        foodDetails: foodDetailsReducer
    }
});
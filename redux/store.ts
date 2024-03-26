import { TypedUseSelectorHook, useSelector } from 'react-redux';
import { gradients } from './slices/gradientSlice';
import { configureStore } from '@reduxjs/toolkit'


export const store = configureStore({
    reducer: {
        gradients: gradients.reducer,
    },
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const userAppSelector: TypedUseSelectorHook<RootState> = useSelector
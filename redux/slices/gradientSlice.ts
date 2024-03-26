import { Gradient } from './../../app/interfaces';
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const prevGradientsSaveData: Gradient[] = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('favoriteList') || '[]') : [];

type initialGradientState = {
    favoriteList: Gradient[];
    isCopied: boolean
}

const initialState: initialGradientState = {
    favoriteList: prevGradientsSaveData,
    isCopied: false,
}


export const gradients = createSlice({
    name: 'favoriteList',
    initialState,
    reducers: {
        addToFavoriteList(state, action: PayloadAction<Gradient>) {
            state.favoriteList.push(action.payload)
            localStorage.setItem('favoriteList', JSON.stringify(state.favoriteList));
        },
        removeGradient(state, action: PayloadAction<string>) {
            state.favoriteList = state.favoriteList.filter((gradient) => gradient.name !== action.payload)
            localStorage.setItem('favoriteList', JSON.stringify(state.favoriteList));
        },
        copyText: (state, action: PayloadAction<string>) => {
            navigator.clipboard.writeText(action.payload);
            state.isCopied = true;
        },
        setIsCopied: (state, action: PayloadAction<boolean>) => {
            state.isCopied = action.payload;
        },
    }
})

export const { addToFavoriteList, removeGradient, copyText, setIsCopied } = gradients.actions

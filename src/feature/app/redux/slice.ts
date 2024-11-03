'use client'
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

type theme = 'dark' | 'light'
type template = 'default'
type colorScheme = 'default' | 'navy-blue' | 'muted-purple-gray' | 'deep-purple' | 'cool-teal' | 'bold-vibrant-magenta' | 'bright-orange'
export const colorSchemaArray: colorScheme[] = ['default', 'navy-blue', 'muted-purple-gray', 'deep-purple', 'cool-teal', 'bold-vibrant-magenta', 'bright-orange']

export interface AppState {
    theme: theme,
    template: template,
    colorScheme: colorScheme
}

const initialState: AppState = {
    theme: 'dark',
    colorScheme: 'muted-purple-gray',
    template: 'default'
}

export const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        changeTheme: (state, action: PayloadAction<theme>) => {
            state.theme = action.payload
        },
        changeTemplate: (state, action: PayloadAction<template>) => {
            state.template = action.payload
        },
        changeColorScheme: (state, action: PayloadAction<colorScheme>) => {
            state.colorScheme = action.payload
        },
    },
})

export const {
    changeTheme,
    changeTemplate,
    changeColorScheme
} = appSlice.actions

export default appSlice.reducer
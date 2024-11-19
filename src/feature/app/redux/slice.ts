'use client'
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

type theme = 'dark' | 'light'
type template = 'default'
type colorScheme = 'default' | 'navy-blue' | 'muted-purple-gray' | 'deep-purple' | 'cool-teal' | 'bold-vibrant-magenta' | 'bright-orange'
type language = 'default' | 'english' | 'bangla'
export const colorSchemaArray: colorScheme[] = ['default', 'navy-blue', 'muted-purple-gray', 'deep-purple', 'cool-teal', 'bold-vibrant-magenta', 'bright-orange']
export const languageArray: language[] = ['default', 'english', 'bangla']

export interface AppState {
    theme: theme,
    template: template,
    colorScheme: colorScheme
    language: language
    documentHeight: number
    documentWidth: number
}

const initialState: AppState = {
    theme: 'dark',
    colorScheme: 'default',
    template: 'default',
    language: 'default',
    documentHeight: 0,
    documentWidth: 0,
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
        changeLanguage: (state, action: PayloadAction<language>) => {
            state.language = action.payload
        },
        changeDocumentHeight: (state, action: PayloadAction<number>) => {
            state.documentHeight = action.payload
        },
        changeDocumentWidth: (state, action: PayloadAction<number>) => {
            state.documentWidth = action.payload
        },
    },
})

export const {
    changeTheme,
    changeTemplate,
    changeColorScheme,
    changeLanguage,
    changeDocumentHeight,
    changeDocumentWidth
} = appSlice.actions

export default appSlice.reducer
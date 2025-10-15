import { configureStore } from "@reduxjs/toolkit"
import filterSlice from './reducer/filterReducer'
import anecdoteReducer from './reducer/anecdoteReducer'

import notificationReducer from './reducer/notificationReducer'


export const store = configureStore({
    reducer:{
        anecdotes: anecdoteReducer,
        filter: filterSlice,
        notification: notificationReducer
    }
})





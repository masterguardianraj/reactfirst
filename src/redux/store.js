import { configureStore } from '@reduxjs/toolkit'
import CountReducer from "./counter/CounterReducer.js"

export const Store = configureStore({
  reducer: {
    countReducer: CountReducer
  },
})



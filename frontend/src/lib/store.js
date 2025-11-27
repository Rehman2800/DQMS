import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userSlice' // ✅ import your reducer

export const makeStore = () => {
  return configureStore({
    reducer: {
      user: userReducer
    }
  })
}

import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  notifications: []
}

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    addNotification: (state, action) => {
      state.notifications.unshift({
        id: Date.now(),
        message: action.payload,
        read: false,
        time: new Date().toLocaleString()
      })
    },
    markAllRead: (state) => {
      state.notifications.forEach(n => n.read = true)
    }
  }
})

export const { addNotification, markAllRead } = notificationSlice.actions
export default notificationSlice.reducer
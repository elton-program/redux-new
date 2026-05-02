import { configureStore } from "@reduxjs/toolkit";
import thingReducer from "../redux/userApi"; 

export const store = configureStore({
  reducer: {
    users: thingReducer, 
  },
});
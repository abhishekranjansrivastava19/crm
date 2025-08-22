import { configureStore } from "@reduxjs/toolkit";
import loginReducer from "../features/loginSlice";
import schoolReducer from "../features/schoolSlice";

const store = configureStore({
  reducer: {
    auth: loginReducer,
    school: schoolReducer,  
  },
});

export default store;

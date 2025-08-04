import { configureStore, createSlice } from "@reduxjs/toolkit";
import counterSlice from "./counter";
import privacySlice from "./privacy";


const counterStore = configureStore({reducer:{
    counter:counterSlice.reducer,
    privacy:privacySlice.reducer
}});


export default counterStore;

//here we created different files for different slices and imported them in the main index.js to attach or merge them with the store


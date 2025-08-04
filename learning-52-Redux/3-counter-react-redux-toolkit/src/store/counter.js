import { createSlice } from "@reduxjs/toolkit";

const counterSlice=createSlice({
    name: 'counter',
    initialState: {counterVal:0},
    reducers:{
        increment:(state )=>{
            state.counterVal++;
        },
        decrement:(state)=>{
            state.counterVal--;

        },
        add:(state, action)=>{
            state.counterVal+=Number(action.payload.num);

        },
        subtract:(state, action)=>{
            state.counterVal-=Number(action.payload); //directly accessing payload as passed the number directly as payload

        }
    }
})


export const counterActions=counterSlice.actions;

export default counterSlice;


import { createSlice } from "@reduxjs/toolkit";
import data from "../imageData";

const foodDetailsSlice = createSlice({
    name: "foodDetails",
    initialState: {
        foodList: data,
        activeType: "maincourse",
        dishesCount:0,
        foodDetails:{}
    },
    reducers: {
        setActiveTab: (state, action) => {
            state.activeType = action.payload;
        },

        setFoodDetails:(state,action)=>{
            state.foodDetails=action.payload;
        },

        closeFoodDetails:(state,action)=>{
            state.foodDetails={};
    },  }
});

export const { setActiveTab, setFoodDetails, closeFoodDetails } = foodDetailsSlice.actions;
export default foodDetailsSlice.reducer;

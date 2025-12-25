import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/weatherAction.ts";

const messageSlice = createSlice({
    name: 'message',
    initialState: 'Enter city name',
    reducers: {},
    extraReducers: builder =>  {
        builder
            .addCase(fetchWeather.fulfilled, ()=>'')
            .addCase(fetchWeather.rejected, ()=>'enter correct city')
    }
})
export default messageSlice.reducer;

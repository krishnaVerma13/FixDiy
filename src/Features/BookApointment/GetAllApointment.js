import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { API_Url,FinAllbookappointment } from '../NwConfig'
//const token=localStorage.getItem("usertoken")

export const GetApointmentFetcher=createAsyncThunk(
  
    'appfetcher/GetApointmentFetcher',
    async()=>{
      try{
        var url=API_Url+FinAllbookappointment
        const request=await axios.get(url)
        const response=await request.data;
        return response
      }catch(error){
        console.log('error occured : ',error.message)
        return error.message
    }
    }
)

export const GetAllAppointment = createSlice({
  name: 'appfetcher',  
  initialState:{
    data:null
  },
  extraReducers:(builder)=>{
    builder
    .addCase(GetApointmentFetcher.pending,(state)=>{
        state.data=null
    })
    .addCase(GetApointmentFetcher.fulfilled,(state,action)=>{
        state.data=action.payload
    })
    .addCase(GetApointmentFetcher.rejected,(state,action)=>{
        state.data=null
    })
  }
})


export default GetAllAppointment.reducer
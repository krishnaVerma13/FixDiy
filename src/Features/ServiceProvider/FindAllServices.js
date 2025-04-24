import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { API_Url,findAllServices } from '../NwConfig'
//const token=localStorage.getItem("usertoken")

export const GetSevricesFetcher=createAsyncThunk(
  
    'servicefetter/GetSevricesFetcher',
    async()=>{
      try{
        var url=API_Url+findAllServices
        const request=await axios.get(url)
        const response=await request.data;
        return response
      }catch(error){
        console.log('error occured : ',error.message)
        return error.message
    }
    }
)

export const FindAllServices = createSlice({
  name: 'servicefetter',  
  initialState:{
    data:null
  },
  extraReducers:(builder)=>{
    builder
    .addCase(GetSevricesFetcher.pending,(state)=>{
        state.data=null
    })
    .addCase(GetSevricesFetcher.fulfilled,(state,action)=>{
        state.data=action.payload
    })
    .addCase(GetSevricesFetcher.rejected,(state,action)=>{
        state.data=null
    })
  }
})


export default FindAllServices.reducer
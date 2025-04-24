import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { API_Url,getallusers } from '../NwConfig'
//const token=localStorage.getItem("usertoken")

export const GetUserFetcher=createAsyncThunk(
  
    'userrgeter/GetUserFetcher',
    async()=>{
      try{
        var url=API_Url+getallusers
        const request=await axios.get(url)
        const response=await request.data;
        return response
      }catch(error){
        console.log('error occured : ',error.message)
        return error.message
    }
    }
)

export const GetAllUser = createSlice({
  name: 'usergeter',  
  initialState:{
    data:null
  },
  extraReducers:(builder)=>{
    builder
    .addCase(GetUserFetcher.pending,(state)=>{
        state.data=null
    })
    .addCase(GetUserFetcher.fulfilled,(state,action)=>{
        state.data=action.payload
    })
    .addCase(GetUserFetcher.rejected,(state,action)=>{
        state.data=null
    })
  }
})


export default GetAllUser.reducer
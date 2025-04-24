import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { API_Url,loginserviceprovider } from '../NwConfig'
//const token=localStorage.getItem("usertoken")

export const LoginServiceProviderFetcher=createAsyncThunk(
  
    'loginSP/LoginServiceProviderFetcher',
    async(form)=>{
      try{
        var url=API_Url+loginserviceprovider
        const request=await axios.post(url,form)
        const response=await request.data;
        return response
      }catch(error){
        console.log('error occured : ',error.message)
        return error.message
    }
    }
)

export const LoginServiceProvider = createSlice({
  name: 'loginSP',  
  initialState:{
    data:null
  },
  extraReducers:(builder)=>{
    builder
    .addCase(LoginServiceProviderFetcher.pending,(state)=>{
        state.data=null
    })
    .addCase(LoginServiceProviderFetcher.fulfilled,(state,action)=>{
        state.data=action.payload
    })
    .addCase(LoginServiceProviderFetcher.rejected,(state,action)=>{
        state.data=null
    })
  }
})


export default LoginServiceProvider.reducer
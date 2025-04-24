import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { API_Url,registerserviceprovider } from '../NwConfig'
//const token=localStorage.getItem("usertoken")

export const RegisterServiceProviderFetcher=createAsyncThunk(
  
    'providerRegister/RegisterServiceProviderFetcher',
    async(form)=>{
      try{
        var url=API_Url+registerserviceprovider
        const request=await axios.post(url,form)
        const response=await request.data;
        return response
      }catch(error){
        console.log('error occured : ',error.message)
        return error.message
    }
    }
)

export const RegisterProvider = createSlice({
  name: 'providerRegister',  
  initialState:{
    data:null
  },
  extraReducers:(builder)=>{
    builder
    .addCase(RegisterServiceProviderFetcher.pending,(state)=>{
        state.data=null
    })
    .addCase(RegisterServiceProviderFetcher.fulfilled,(state,action)=>{
        state.data=action.payload
    })
    .addCase(RegisterServiceProviderFetcher.rejected,(state,action)=>{
        state.data=null
    })
  }
})


export default RegisterProvider.reducer
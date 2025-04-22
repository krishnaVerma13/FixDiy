import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { API_Url,register } from '../NwConfig'
//const token=localStorage.getItem("usertoken")

export const RegisterUserFetcher=createAsyncThunk(
  
    'userrregister/RegisterUserFetcher',
    async(form)=>{
      try{
        var url=API_Url+register
        const request=await axios.post(url,form)
        const response=await request.data;
        return response
      }catch(error){
        console.log('error occured : ',error.message)
        return error.message
    }
    }
)

export const Register = createSlice({
  name: 'userregister',  
  initialState:{
    data:null
  },
  extraReducers:(builder)=>{
    builder
    .addCase(RegisterUserFetcher.pending,(state)=>{
        state.data=null
    })
    .addCase(RegisterUserFetcher.fulfilled,(state,action)=>{
        state.data=action.payload
    })
    .addCase(RegisterUserFetcher.rejected,(state,action)=>{
        state.data=null
    })
  }
})


export default Register.reducer
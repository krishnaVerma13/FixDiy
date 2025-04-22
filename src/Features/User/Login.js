import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { API_Url,login } from '../NwConfig'
//const token=localStorage.getItem("usertoken")

export const LoginUserFetcher=createAsyncThunk(
  
    'userrlogin/LoginUserFetcher',
    async(form)=>{
      try{
        var url=API_Url+login
        const request=await axios.post(url,form)
        const response=await request.data;
        return response
      }catch(error){
        console.log('error occured : ',error.message)
        return error.message
    }
    }
)

export const Login = createSlice({
  name: 'userlogin',  
  initialState:{
    data:null
  },
  extraReducers:(builder)=>{
    builder
    .addCase(LoginUserFetcher.pending,(state)=>{
        state.data=null
    })
    .addCase(LoginUserFetcher.fulfilled,(state,action)=>{
        state.data=action.payload
    })
    .addCase(LoginUserFetcher.rejected,(state,action)=>{
        state.data=null
    })
  }
})


export default Login.reducer
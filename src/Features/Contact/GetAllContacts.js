import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { API_Url,findAllContacts } from '../NwConfig'
//const token=localStorage.getItem("usertoken")

export const GetContactFetcher=createAsyncThunk(
  
    'congetter/GetContactFetcher',
    async()=>{
      try{
        var url=API_Url+findAllContacts
        const request=await axios.get(url)
        const response=await request.data;
        return response
      }catch(error){
        console.log('error occured : ',error.message)
        return error.message
    }
    }
)

export const GetAllContacts = createSlice({
  name: 'congetter',  
  initialState:{
    data:null
  },
  extraReducers:(builder)=>{
    builder
    .addCase(GetContactFetcher.pending,(state)=>{
        state.data=null
    })
    .addCase(GetContactFetcher.fulfilled,(state,action)=>{
        state.data=action.payload
    })
    .addCase(GetContactFetcher.rejected,(state,action)=>{
        state.data=null
    })
  }
})


export default GetAllContacts.reducer
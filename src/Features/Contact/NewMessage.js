import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { API_Url,sendmessage } from '../NwConfig'
//const token=localStorage.getItem("usertoken")

export const SendMessagefetcher=createAsyncThunk(
  
    'messagesend/SendMessagefetcher',
    async(form)=>{
      try{
        var url=API_Url+sendmessage
        const request=await axios.post(url,form)
        const response=await request.data;
        return response
      }catch(error){
        console.log('error occured : ',error.message)
        return error.message
    }
    }
)

export const NewMessage = createSlice({
  name: 'messagesend',  
  initialState:{
    data:null
  },
  extraReducers:(builder)=>{
    builder
    .addCase(SendMessagefetcher.pending,(state)=>{
        state.data=null
    })
    .addCase(SendMessagefetcher.fulfilled,(state,action)=>{
        state.data=action.payload
    })
    .addCase(SendMessagefetcher.rejected,(state,action)=>{
        state.data=null
    })
  }
})


export default NewMessage.reducer
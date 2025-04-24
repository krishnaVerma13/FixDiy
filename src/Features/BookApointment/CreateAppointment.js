import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { API_Url,bookappointment } from '../NwConfig'
//const token=localStorage.getItem("usertoken")

export const CreateNewAppointment=createAsyncThunk(
  
    'appcreate/CreateNewAppointment',
    async(form)=>{
      try{
        var url=API_Url+bookappointment
        const request=await axios.post(url,form)
        const response=await request.data;
        return response
      }catch(error){
        console.log('error occured : ',error.message)
        return error.message
    }
    }
)

export const CreateAppointment = createSlice({
  name: 'appcreate',  
  initialState:{
    data:null
  },
  extraReducers:(builder)=>{
    builder
    .addCase(CreateNewAppointment.pending,(state)=>{
        state.data=null
    })
    .addCase(CreateNewAppointment.fulfilled,(state,action)=>{
        state.data=action.payload
    })
    .addCase(CreateNewAppointment.rejected,(state,action)=>{
        state.data=null
    })
  }
})


export default CreateAppointment.reducer
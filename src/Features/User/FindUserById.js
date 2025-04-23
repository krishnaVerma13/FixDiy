import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_Url, finuserbyid } from '../NwConfig';
//const token=localStorage.getItem("usertoken")

export const UserFetcher = createAsyncThunk(
  'userrlogin/UserFetcher',
  async (id) => {
    try {
      var url = API_Url + finuserbyid;
      const request = await axios.post(url, id);
      const response = await request.data;
      return response;
    } catch (error) {
      console.log('error occured : ', error.message);
      return error.message;
    }
  }
);

export const FindUserById = createSlice({
  name: 'userlogin',
  initialState: {
    data: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(UserFetcher.pending, (state) => {
        state.data = null;
      })
      .addCase(UserFetcher.fulfilled, (state, action) => {
        state.data = action.payload;
      })
      .addCase(UserFetcher.rejected, (state) => {
        state.data = null;
      });
  },
});

export default FindUserById.reducer;
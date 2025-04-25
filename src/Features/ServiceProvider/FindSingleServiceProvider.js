import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_Url, findServicepovider } from '../NwConfig';
//const token=localStorage.getItem("usertoken")

export const FindServiceProvider = createAsyncThunk(
  'userrlogin/UserFetcher',
  async (id) => {
    try {
      var url = API_Url + findServicepovider;
      const request = await axios.post(url, id);
      const response = await request.data;
      return response;
    } catch (error) {
      console.log('error occured : ', error.message);
      return error.message;
    }
  }
);

export const FindSingleServiceProvider = createSlice({
  name: 'userlogin',
  initialState: {
    data: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(FindServiceProvider.pending, (state) => {
        state.data = null;
      })
      .addCase(FindServiceProvider.fulfilled, (state, action) => {
        state.data = action.payload;
      })
      .addCase(FindServiceProvider.rejected, (state) => {
        state.data = null;
      });
  },
});

export default FindSingleServiceProvider.reducer;
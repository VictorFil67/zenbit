import { createAsyncThunk } from "@reduxjs/toolkit";
import { api, setToken } from "../../api/api";

export const fetchPicturesThunk = createAsyncThunk(
  "pictures/getPictures",
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      if (token) {
        setToken(token);
      } else {
        return thunkAPI.rejectWithValue("Token is not exist");
      }
      const { data } = await api("pictures");
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message ?? error.message
      );
    }
  }
);

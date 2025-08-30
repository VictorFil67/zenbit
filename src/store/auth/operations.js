import { createAsyncThunk } from "@reduxjs/toolkit";
import { api, clearToken, setToken } from "../../api/api";

export const signUpThunk = createAsyncThunk(
  "auth/signUp",
  async (body, thunkAPI) => {
    try {
      const { data } = await api.post("auth/register", body);
      return data;
    } catch (error) {
      console.log(error);
      return thunkAPI.rejectWithValue(
        error.response.data.message ?? error.message
      );
    }
  }
);
export const signInThunk = createAsyncThunk(
  "auth/signIn",
  async (body, thunkAPI) => {
    try {
      const { data } = await api.post("auth/login", body);
      setToken(data.token);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message ?? error.message
      );
    }
  }
);
export const currentThunk = createAsyncThunk(
  "auth/current",
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;

      if (token) {
        setToken(token);
      } else {
        return thunkAPI.rejectWithValue("Token is not exist");
      }
      const { data } = await api("auth/current");
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message ?? error.message
      );
    }
  }
);
export const logoutThunk = createAsyncThunk(
  "auth/logout",
  async (_, thunkAPI) => {
    try {
      const { data } = await api.post("auth/logout");
      clearToken();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message ?? error.message
      );
    }
  }
);
export const forgotThunk = createAsyncThunk(
  "auth/forgotPassword",
  async (body, thunkAPI) => {
    try {
      const result = await api.put("auth/forgot-password", body);
      console.log(result.data.message);
      const { data } = result;
      console.log(data.message);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message ?? error.message
      );
    }
  }
);
export const updatePasswordThunk = createAsyncThunk(
  "auth/updatePassword",
  async ({ tempCode, newPassword }, thunkAPI) => {
    console.log(tempCode);
    try {
      const { data } = await api.put(
        `auth/update-password/${tempCode.tempCode}`,
        { newPassword }
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message ?? error.message
      );
    }
  }
);

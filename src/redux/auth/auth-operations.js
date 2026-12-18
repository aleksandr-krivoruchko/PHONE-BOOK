import axios from 'axios';
import { toast } from 'react-toastify';

import { createAsyncThunk } from '@reduxjs/toolkit';

// Turns a server error into a readable message
function errorMessage(error, fallback) {
  const data = error.response?.data;
  const fields = data?.errors && Object.values(data.errors);
  if (fields?.length) {
    const field = fields[0];
    if (field.path === 'password' && field.kind === 'minlength') {
      return `Пароль має бути не менше ${field.properties?.minlength ?? 7} символів`;
    }
    return field.message;
  }
  if (data?.code === 11000 || /duplicate|exist/i.test(data?.message ?? '')) {
    return 'Користувач з такою поштою вже існує';
  }
  return fallback ?? data?.message ?? error.message;
}

axios.defaults.baseURL = 'https://connections-api.goit.global';

const token = {
  set(token) {
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
  },
  unset() {
    axios.defaults.headers.common.Authorization = '';
  },
};

const register = createAsyncThunk(
  'auth/register',
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await axios.post('/users/signup', credentials);
      token.set(data.token);
      return data;
    } catch (error) {
      toast.error(errorMessage(error));
      return rejectWithValue(error.response?.data);
    }
  }
);

const logIn = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await axios.post('/users/login', credentials);
      token.set(data.token);
      return data;
    } catch (error) {
      const message =
        error.response?.status === 400
          ? 'Невірна пошта або пароль'
          : errorMessage(error);
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const logOut = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await axios.post('/users/logout');
      token.unset();
    } catch (error) {
      toast(`${error.response.statusText}. Try once more`);
      return rejectWithValue(error.response.statusText);
    }
  }
);

const fetchCurrentUser = createAsyncThunk(
  'auth/refresh',
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;

    if (persistedToken === null) {
      return thunkAPI.rejectWithValue("Error! You don't have a token");
    }

    token.set(persistedToken);
    try {
      const { data } = await axios.get('/users/current');
      return data;
    } catch (error) {
      toast(`${error.message}. Try once more`);
      return thunkAPI.rejectWithValue(error.response.statusText);
    }
  }
);

const authOperations = {
  register,
  logOut,
  logIn,
  fetchCurrentUser,
};
export default authOperations;

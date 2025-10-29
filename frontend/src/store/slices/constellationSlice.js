import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

// 获取所有星座信息thunk
export const fetchAllConstellations = createAsyncThunk(
  'constellation/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/constellations');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取星座信息失败');
    }
  }
);

// 获取单个星座详情thunk
export const fetchConstellationDetail = createAsyncThunk(
  'constellation/fetchDetail',
  async (constellationId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/constellations/${constellationId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取星座详情失败');
    }
  }
);

// 根据日期获取星座thunk
export const getConstellationByDate = createAsyncThunk(
  'constellation/getByDate',
  async (date, { rejectWithValue }) => {
    try {
      const response = await api.get(`/constellations/by-date?date=${date}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '根据日期获取星座失败');
    }
  }
);

// 星座速配thunk
export const getConstellationMatch = createAsyncThunk(
  'constellation/getMatch',
  async ({ constellation1, constellation2 }, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `/constellations/match?constellation1=${constellation1}&constellation2=${constellation2}`
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取星座配对信息失败');
    }
  }
);

const initialState = {
  constellations: [],
  currentConstellation: null,
  favoriteConstellations: [],
  matchResult: null,
  loading: false,
  error: null,
};

const constellationSlice = createSlice({
  name: 'constellation',
  initialState,
  reducers: {
    addFavoriteConstellation: (state, action) => {
      if (!state.favoriteConstellations.find(item => item.id === action.payload.id)) {
        state.favoriteConstellations.push(action.payload);
      }
    },
    removeFavoriteConstellation: (state, action) => {
      state.favoriteConstellations = state.favoriteConstellations.filter(
        item => item.id !== action.payload
      );
    },
    clearMatchResult: (state) => {
      state.matchResult = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 获取所有星座
      .addCase(fetchAllConstellations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllConstellations.fulfilled, (state, action) => {
        state.loading = false;
        state.constellations = action.payload;
      })
      .addCase(fetchAllConstellations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 获取单个星座详情
      .addCase(fetchConstellationDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchConstellationDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.currentConstellation = action.payload;
      })
      .addCase(fetchConstellationDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 根据日期获取星座
      .addCase(getConstellationByDate.pending, (state) => {
        state.loading = true;
      })
      .addCase(getConstellationByDate.fulfilled, (state, action) => {
        state.loading = false;
        state.currentConstellation = action.payload;
      })
      .addCase(getConstellationByDate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 获取星座配对
      .addCase(getConstellationMatch.pending, (state) => {
        state.loading = true;
      })
      .addCase(getConstellationMatch.fulfilled, (state, action) => {
        state.loading = false;
        state.matchResult = action.payload;
      })
      .addCase(getConstellationMatch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  addFavoriteConstellation,
  removeFavoriteConstellation,
  clearMatchResult,
  clearError,
} = constellationSlice.actions;

export default constellationSlice.reducer;
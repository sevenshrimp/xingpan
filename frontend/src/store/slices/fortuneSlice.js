import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

// 获取每日运势thunk
export const fetchDailyFortune = createAsyncThunk(
  'fortune/daily',
  async (constellationId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/fortunes/daily/${constellationId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取每日运势失败');
    }
  }
);

// 获取每周运势thunk
export const fetchWeeklyFortune = createAsyncThunk(
  'fortune/weekly',
  async (constellationId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/fortunes/weekly/${constellationId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取每周运势失败');
    }
  }
);

// 获取每月运势thunk
export const fetchMonthlyFortune = createAsyncThunk(
  'fortune/monthly',
  async (constellationId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/fortunes/monthly/${constellationId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取每月运势失败');
    }
  }
);

// 获取每年运势thunk
export const fetchYearlyFortune = createAsyncThunk(
  'fortune/yearly',
  async (constellationId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/fortunes/yearly/${constellationId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取每年运势失败');
    }
  }
);

// 获取自定义日期运势thunk
export const fetchCustomFortune = createAsyncThunk(
  'fortune/custom',
  async ({ constellationId, date }, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `/fortunes/custom/${constellationId}?date=${date}`
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取自定义日期运势失败');
    }
  }
);

const initialState = {
  dailyFortune: null,
  weeklyFortune: null,
  monthlyFortune: null,
  yearlyFortune: null,
  customFortune: null,
  loading: false,
  error: null,
  lastUpdated: {
    daily: null,
    weekly: null,
    monthly: null,
    yearly: null,
  },
};

const fortuneSlice = createSlice({
  name: 'fortune',
  initialState,
  reducers: {
    clearFortuneData: (state) => {
      state.dailyFortune = null;
      state.weeklyFortune = null;
      state.monthlyFortune = null;
      state.yearlyFortune = null;
      state.customFortune = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 每日运势
      .addCase(fetchDailyFortune.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDailyFortune.fulfilled, (state, action) => {
        state.loading = false;
        state.dailyFortune = action.payload;
        state.lastUpdated.daily = new Date().toISOString();
      })
      .addCase(fetchDailyFortune.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 每周运势
      .addCase(fetchWeeklyFortune.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeeklyFortune.fulfilled, (state, action) => {
        state.loading = false;
        state.weeklyFortune = action.payload;
        state.lastUpdated.weekly = new Date().toISOString();
      })
      .addCase(fetchWeeklyFortune.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 每月运势
      .addCase(fetchMonthlyFortune.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMonthlyFortune.fulfilled, (state, action) => {
        state.loading = false;
        state.monthlyFortune = action.payload;
        state.lastUpdated.monthly = new Date().toISOString();
      })
      .addCase(fetchMonthlyFortune.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 每年运势
      .addCase(fetchYearlyFortune.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchYearlyFortune.fulfilled, (state, action) => {
        state.loading = false;
        state.yearlyFortune = action.payload;
        state.lastUpdated.yearly = new Date().toISOString();
      })
      .addCase(fetchYearlyFortune.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 自定义日期运势
      .addCase(fetchCustomFortune.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCustomFortune.fulfilled, (state, action) => {
        state.loading = false;
        state.customFortune = action.payload;
      })
      .addCase(fetchCustomFortune.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFortuneData, clearError } = fortuneSlice.actions;

export default fortuneSlice.reducer;
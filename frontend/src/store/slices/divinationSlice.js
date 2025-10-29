import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

// 获取塔罗牌列表thunk
export const fetchTarotCards = createAsyncThunk(
  'divination/tarotCards',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/divination/tarot/cards');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取塔罗牌列表失败');
    }
  }
);

// 塔罗牌占卜thunk
export const performTarotReading = createAsyncThunk(
  'divination/tarotReading',
  async ({ spreadType, question }, { rejectWithValue }) => {
    try {
      const response = await api.post('/divination/tarot/reading', { spreadType, question });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '塔罗牌占卜失败');
    }
  }
);

// 星座配对占卜thunk
export const performConstellationMatch = createAsyncThunk(
  'divination/constellationMatch',
  async ({ constellation1, constellation2 }, { rejectWithValue }) => {
    try {
      const response = await api.post('/divination/constellation/match', { constellation1, constellation2 });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '星座配对占卜失败');
    }
  }
);

// 获取心理测试列表thunk
export const fetchPsychologyTests = createAsyncThunk(
  'divination/psychologyTests',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/divination/psychology/tests');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取心理测试列表失败');
    }
  }
);

// 提交心理测试答案thunk
export const submitPsychologyTest = createAsyncThunk(
  'divination/submitPsychologyTest',
  async ({ testId, answers }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/divination/psychology/test/${testId}`, { answers });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '提交心理测试答案失败');
    }
  }
);

// 解梦分析thunk
export const analyzeDream = createAsyncThunk(
  'divination/analyzeDream',
  async (dreamContent, { rejectWithValue }) => {
    try {
      const response = await api.post('/divination/dream/analyze', { content: dreamContent });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '解梦分析失败');
    }
  }
);

const initialState = {
  tarotCards: [],
  tarotReading: null,
  constellationMatch: null,
  psychologyTests: [],
  currentPsychologyTest: null,
  testResult: null,
  dreamAnalysis: null,
  loading: false,
  error: null,
  history: [],
};

const divinationSlice = createSlice({
  name: 'divination',
  initialState,
  reducers: {
    addToHistory: (state, action) => {
      state.history.unshift(action.payload);
      // 限制历史记录数量
      if (state.history.length > 20) {
        state.history.pop();
      }
    },
    clearHistory: (state) => {
      state.history = [];
    },
    clearCurrentReading: (state) => {
      state.tarotReading = null;
      state.constellationMatch = null;
      state.testResult = null;
      state.dreamAnalysis = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 获取塔罗牌列表
      .addCase(fetchTarotCards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTarotCards.fulfilled, (state, action) => {
        state.loading = false;
        state.tarotCards = action.payload;
      })
      .addCase(fetchTarotCards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 塔罗牌占卜
      .addCase(performTarotReading.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(performTarotReading.fulfilled, (state, action) => {
        state.loading = false;
        state.tarotReading = action.payload;
      })
      .addCase(performTarotReading.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 星座配对占卜
      .addCase(performConstellationMatch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(performConstellationMatch.fulfilled, (state, action) => {
        state.loading = false;
        state.constellationMatch = action.payload;
      })
      .addCase(performConstellationMatch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 获取心理测试列表
      .addCase(fetchPsychologyTests.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPsychologyTests.fulfilled, (state, action) => {
        state.loading = false;
        state.psychologyTests = action.payload;
      })
      .addCase(fetchPsychologyTests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 提交心理测试答案
      .addCase(submitPsychologyTest.pending, (state) => {
        state.loading = true;
      })
      .addCase(submitPsychologyTest.fulfilled, (state, action) => {
        state.loading = false;
        state.testResult = action.payload;
      })
      .addCase(submitPsychologyTest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 解梦分析
      .addCase(analyzeDream.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(analyzeDream.fulfilled, (state, action) => {
        state.loading = false;
        state.dreamAnalysis = action.payload;
      })
      .addCase(analyzeDream.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  addToHistory,
  clearHistory,
  clearCurrentReading,
  clearError,
} = divinationSlice.actions;

export default divinationSlice.reducer;
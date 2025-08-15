import {createSlice} from '@reduxjs/toolkit';

type OnboardingState = {
  completed: boolean;
  completedAt?: string | null;
};

const initialState: OnboardingState = {
  completed: false,
  completedAt: null,
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    complete(state) {
      state.completed = true;
      state.completedAt = new Date().toISOString();
    },
    reset(state) {
      state.completed = false;
      state.completedAt = null;
    },
  },
});

export const {complete, reset} = onboardingSlice.actions;
export default onboardingSlice.reducer;

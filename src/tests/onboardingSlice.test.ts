import reducer, {complete, reset} from '../redux/slices/onboarding/onboardingSlice.ts';

describe('onboarding slice', () => {
  it('should complete onboarding', () => {
    const state = reducer(undefined, complete());
    expect(state.completed).toBe(true);
    expect(state.completedAt).toBeTruthy();
  });

  it('should reset onboarding', () => {
    const state = reducer({completed: true, completedAt: '2025-01-01'}, reset());
    expect(state.completed).toBe(false);
    expect(state.completedAt).toBeNull();
  });
});

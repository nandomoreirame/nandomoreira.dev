export const showIllustrativeSample = (env: { DEV: boolean; MODE: string }): boolean =>
  (env.DEV && env.MODE === 'development') || env.MODE === 'staging';

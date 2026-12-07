import { defaultExclude, defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    passWithNoTests: true,
    environment: 'jsdom',
    exclude: [...defaultExclude, 'tests/**']
  },
  resolve: {
    tsconfigPaths: true
  }
});

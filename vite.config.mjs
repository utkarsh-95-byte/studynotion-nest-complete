import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'REACT_APP_')
  const clientKeys = [
    'REACT_APP_SESSION_A',
    'REACT_APP_BASE_URL',
    'REACT_APP_SOCKET_URL',
    'REACT_APP_RAZORPAY_TEST_KEY',
  ]
  return {
    plugins: [react()],
    define: Object.fromEntries(clientKeys.map((key) => [
      'process.env.' + key, JSON.stringify(env[key] ?? ''),
    ])),
    build: { outDir: 'build' },
  }
})

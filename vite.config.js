import { defineConfig } from 'vite';
// Xem trước do OhMyGame chạy, truyền HOST/PORT qua biến môi trường; đường dẫn tương đối để bản build chạy ở đâu cũng được.
export default defineConfig({
  base: './',
  server: { host: process.env.HOST || '127.0.0.1', port: Number(process.env.PORT) || 5173, strictPort: !!process.env.PORT },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
  esbuild: { target: 'es2022' },
  optimizeDeps: { esbuildOptions: { target: 'es2022' } },
});

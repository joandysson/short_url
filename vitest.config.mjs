import { defineConfig } from 'vitest/config';
import { fileURLToPath, URL } from 'node:url';
const folders = { controllers: 'app/controllers', models: 'app/models', validators: 'app/validators', utils: 'app/utils', routers: 'routers', views: 'views', database: 'database', interfaces: 'interfaces' };
export default defineConfig({
  resolve: { alias: Object.fromEntries(Object.entries(folders).map(([name, folder]) => ['@' + name, fileURLToPath(new URL('./src/' + folder, import.meta.url))])) },
  test: { include: ['src/tests/**/*.test.ts'] },
});

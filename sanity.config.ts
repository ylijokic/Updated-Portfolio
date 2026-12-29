import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import schemas from '@/sanity/schemas';

const config = defineConfig({
  projectId: 'cxq2tyew',
  dataset: 'production',
  title: 'My Personal Website',
  apiVersion: '2024-01-06',
  basePath: '/admin',
  plugins: [structureTool()],
  schema: { types: schemas },
});

export default config;

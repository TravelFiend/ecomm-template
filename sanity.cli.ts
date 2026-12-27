import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: 'o8bji94d',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'development'
  },
  studioHost: process.env.SANITY_STUDIO_HOSTNAME,
  project: {
    basePath: '/admin'
  },
  /**
   * Enable auto-updates for studios.
   * Learn more at https://www.sanity.io/docs/cli#auto-updates
   */
  deployment: {
    appId: 'za9agr641m0an42nmugr71cp',
    autoUpdates: true
  },
  typegen: {
    path: 'src/**/*.{ts,tsx,js,jsx}',
    schema: 'schema.json',
    generates: './src/sanity/types/generatedTypes.ts'
  }
});

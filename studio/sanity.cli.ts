import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: 'o8bji94d',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'development'
  },
  /**
   * Enable auto-updates for studios.
   * Learn more at https://www.sanity.io/docs/cli#auto-updates
   */
  deployment: {
    appId: 'kwgm5ui28kj4a10zqqlc2gaj',
    autoUpdates: true
  },
  typegen: {
    path: '../web/src/**/*.{ts,tsx,js,jsx}',
    schema: 'schema.json',
    generates: '../web/src/sanity/types/generatedTypes.ts'
  }
});

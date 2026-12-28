import { defineConfig, type WorkspaceOptions } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { colorInput } from '@sanity/color-input';
import { cloudinarySchemaPlugin } from 'sanity-plugin-cloudinary';
import { inlineSvgInput } from '@focus-reactive/sanity-plugin-inline-svg-input';
import schemaTypes from './schemas';
import structure, { getDefaultDocumentNode } from './schemas/structure';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'o8bji94d';
const apiVersion = process.env.SANITY_STUDIO_API_VERSION || '2026-08-22';

const sharedConfig: Pick<WorkspaceOptions, 'projectId' | 'plugins' | 'schema'> =
  {
    projectId,
    plugins: [
      structureTool({
        structure,
        defaultDocumentNode: getDefaultDocumentNode
      }),
      colorInput(),
      visionTool({
        defaultApiVersion: `v${apiVersion}`
      }),
      inlineSvgInput(),
      cloudinarySchemaPlugin()
    ],
    schema: { types: schemaTypes }
  };
// generates Sanity Studio with 2 different workspaces
const config = defineConfig([
  {
    ...sharedConfig,
    name: 'development',
    title: 'Development (Sandbox)',
    basePath: '/development',
    subtitle: 'Playground, do whatever (development dataset)',
    dataset: 'development'
  },
  {
    ...sharedConfig,
    name: 'production',
    title: 'Production (LIVE)',
    basePath: '/production',
    subtitle: 'Live content (production dataset)',
    dataset: 'production'
  }
]);

export default config;

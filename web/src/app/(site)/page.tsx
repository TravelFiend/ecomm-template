import { getHomepage } from '@groq/queries/homepage';
import ContentBlocks from '@/components/blocks/ContentBlocks';

export default async function HomePage() {
  const homepage = await getHomepage();

  if (!homepage) {
    return (
      <div className="flex size-full items-center justify-center">
        <p>Publish a Homepage document in Sanity Studio to get started.</p>
      </div>
    );
  }

  const { contentBlocks } = homepage;

  return <ContentBlocks contentBlocks={contentBlocks} />;
}

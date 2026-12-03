import { Redirect, useLocalSearchParams } from 'expo-router';
import Head from 'expo-router/head';

import { SectionScreen } from '@/screens/section';
import { findSection, sections } from '@/sections';

export function generateStaticParams() {
  return sections.map((section) => ({ slug: section.slug }));
}

export default function SectionRoute() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const section = findSection(slug);

  if (!section) {
    return <Redirect href="/" />;
  }

  return (
    <>
      <Head>
        <title>{`${section.title} | React Native in the Age of AI`}</title>
        <meta name="description" content={section.body} />
        <link rel="alternate" type="text/markdown" href={`/${section.slug}.md`} />
      </Head>
      <SectionScreen key={section.slug} section={section} />
    </>
  );
}

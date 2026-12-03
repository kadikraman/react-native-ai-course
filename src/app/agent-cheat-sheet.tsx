import Head from 'expo-router/head';

import { cheatSheet } from '@/cheat-sheet';
import { SectionScreen } from '@/screens/section';

export default function AgentCheatSheetRoute() {
  return (
    <>
      <Head>
        <title>{`${cheatSheet.title} | React Native in the Age of AI`}</title>
        <meta name="description" content={cheatSheet.body} />
        <link rel="alternate" type="text/markdown" href={`/${cheatSheet.slug}.md`} />
      </Head>
      <SectionScreen section={cheatSheet} />
    </>
  );
}

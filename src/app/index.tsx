import Head from 'expo-router/head';

import { Home } from '@/screens/home';

export default function HomeRoute() {
  return (
    <>
      <Head>
        <title>React Native in the Age of AI</title>
        <meta
          name="description"
          content="A hands-on workshop for Master.dev. From idea to App Store."
        />
      </Head>
      <Home />
    </>
  );
}

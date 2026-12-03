import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/components/theme-provider';
import { fonts } from '@/theme';

type Tier = {
  title: string;
  who: string;
  review: string;
  // A way to share the app that does not go through the store.
  outside?: boolean;
};

// Checked on 2026-11-28 against the Apple and Google docs.
const stores: { name: string; tiers: Tier[] }[] = [
  {
    name: 'Apple',
    tiers: [
      {
        title: 'TestFlight, internal',
        who: 'Up to 100 people on your App Store Connect team.',
        review: 'No review.',
      },
      {
        title: 'TestFlight, external',
        who: 'Up to 10,000 testers, by email or a public link.',
        review: 'A short Beta App Review of your first build.',
      },
      {
        title: 'App Store',
        who: 'Everyone.',
        review: 'Full App Review, with every store form filled in.',
      },
    ],
  },
  {
    name: 'Google',
    tiers: [
      {
        title: 'APK link',
        who: 'Anyone with the link. Outside Google Play.',
        review: 'No review.',
        outside: true,
      },
      {
        title: 'Internal testing',
        who: 'Up to 100 testers you invite.',
        review: 'You can start before your app setup is done.',
      },
      {
        title: 'Closed testing',
        who: 'Testers you invite.',
        review:
          'New personal accounts need 12 testers, opted in for 14 days in a row, before they can apply for production.',
      },
      {
        title: 'Open testing',
        who: 'Anyone can join from Google Play.',
        review: 'Opens up after you get production access.',
      },
      {
        title: 'Production',
        who: 'Everyone on Google Play.',
        review: 'Google review, with your store listing and app content filled in.',
      },
    ],
  },
];

// The testing tiers of each store, from the fewest people to everyone.
export function StoreTiers() {
  const { c, isDesktop } = useTheme();
  return (
    <View
      style={[
        styles.row,
        { flexDirection: isDesktop ? 'row' : 'column', gap: isDesktop ? 24 : 20 },
      ]}
    >
      {stores.map((store) => (
        <View
          key={store.name}
          style={[styles.store, { borderColor: c.rule, padding: isDesktop ? 28 : 20 }]}
        >
          <Text role="heading" aria-level={3} style={[styles.storeName, { color: c.text }]}>
            {store.name}
          </Text>
          <View role="list" aria-label={`${store.name} testing tiers`}>
            {store.tiers.map((tier, index) => (
              <TierRow
                key={tier.title}
                tier={tier}
                number={index + 1}
                last={index === store.tiers.length - 1}
              />
            ))}
          </View>
          <Text style={[styles.direction, { color: c.muted }]}>
            Top to bottom: more people, more review.
          </Text>
        </View>
      ))}
    </View>
  );
}

function TierRow({ tier, number, last }: { tier: Tier; number: number; last: boolean }) {
  const { c } = useTheme();
  return (
    <View role="listitem" style={styles.tier}>
      <View style={styles.rail}>
        <View
          style={[
            styles.dot,
            tier.outside
              ? { borderColor: c.outline, borderStyle: 'dashed', backgroundColor: 'transparent' }
              : { borderColor: c.softBlue, backgroundColor: c.softBlue },
          ]}
        >
          <Text style={[styles.dotText, { color: c.text }]}>{number}</Text>
        </View>
        {last ? null : <View style={[styles.line, { backgroundColor: c.rule }]} />}
      </View>
      <View style={[styles.tierBody, { paddingBottom: last ? 0 : 22 }]}>
        <Text style={[styles.tierTitle, { color: c.text }]}>{tier.title}</Text>
        <Text style={[styles.body, { color: c.text }]}>
          <Text style={[styles.label, { color: c.muted }]}>Who: </Text>
          {tier.who}
        </Text>
        <Text style={[styles.body, { color: c.text }]}>
          <Text style={[styles.label, { color: c.muted }]}>Review: </Text>
          {tier.review}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
  },
  store: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    gap: 20,
  },
  storeName: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 32,
  },
  tier: {
    flexDirection: 'row',
    gap: 14,
  },
  rail: {
    alignItems: 'center',
    width: 30,
  },
  dot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
  },
  line: {
    flex: 1,
    width: 1.5,
    marginVertical: 4,
  },
  tierBody: {
    flex: 1,
    gap: 4,
  },
  tierTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 17,
    lineHeight: 30,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
  },
  label: {
    fontFamily: fonts.bodyMedium,
  },
  direction: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
});

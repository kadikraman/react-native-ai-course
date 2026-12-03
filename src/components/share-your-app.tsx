import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { InlineCode } from '@/components/content/inline-code';
import { CheckIcon } from '@/components/icons';
import { useTheme } from '@/components/theme-provider';
import { fonts } from '@/theme';
import { isFocusVisible } from '@/utils/is-focus-visible';
import { emphasisFont, splitLinks } from '@/utils/split-links';

type Phone = 'iphone' | 'android';
type Computer = 'mac' | 'other';
type Answers = { phone: Phone; computer: Computer; account: boolean };

type Route = {
  title: string;
  how: string | ((answers: Answers) => string);
  who: (answers: Answers) => string;
  cost: string | ((answers: Answers) => string);
  // What is missing for this route, or null when the student can use it.
  needs: (answers: Answers) => string | null;
};

// Checked on 2026-11-28 against the Expo, Apple, and Google docs.
const routes: Record<Phone, Route[]> = {
  iphone: [
    {
      title: 'Expo Go',
      how: 'Run `npx expo start` and scan the QR code.',
      who: () => 'Only you, while your computer runs the dev server.',
      cost: 'Free',
      needs: () => null,
    },
    {
      title: 'Your own build on your iPhone',
      how: ({ computer }) =>
        computer === 'mac'
          ? 'Plug in your iPhone, sign in to Xcode with your Apple Account, and run `npx expo run:ios --device`.'
          : 'Register your iPhone with `eas device:create`, then run `eas build --platform ios --profile development`. Expo Build compiles and signs it in the cloud. Turn on Developer Mode on your iPhone to open it.',
      who: ({ computer, account }) =>
        computer !== 'mac'
          ? 'Only the iPhones you register, up to 100 a year.'
          : account
            ? 'Only your own iPhones. It lasts up to a year.'
            : 'Only your own iPhones. It stops opening after 7 days, and you can have 3 apps like this on each iPhone.',
      cost: ({ computer }) =>
        computer === 'mac'
          ? 'Free'
          : 'The free Expo plan has 15 iOS builds, plus the Apple Developer Program',
      needs: ({ computer, account }) =>
        computer === 'mac' || account
          ? null
          : 'Needs a Mac with Xcode, or the Apple Developer Program ($99 a year) to build in the cloud.',
    },
    {
      title: 'A link with Expo Build',
      how: 'Register each iPhone with `eas device:create`, then run `eas build --platform ios --profile preview`. Expo Build compiles it on a Mac in the cloud, so any computer works.',
      who: () => 'Up to 100 iPhones a year that you register. A new iPhone needs a new build.',
      cost: 'The free Expo plan has 15 iOS builds, plus the Apple Developer Program',
      needs: ({ account }) => (account ? null : 'Needs the Apple Developer Program, $99 a year.'),
    },
    {
      title: 'TestFlight',
      how: 'Run `eas build --platform ios`, then `eas submit --platform ios`. Testers install it with the TestFlight app.',
      who: () =>
        'Up to 10,000 testers, by email or a public link. Apple checks your first build before outside testers get it.',
      cost: 'Apple Developer Program, $99 a year',
      needs: ({ account }) => (account ? null : 'Needs the Apple Developer Program, $99 a year.'),
    },
    {
      title: 'The App Store',
      how: 'Submit with `eas submit`, and pass App Review. We do this in "Ship to the stores".',
      who: () => 'Everyone.',
      cost: 'Apple Developer Program, $99 a year',
      needs: ({ account }) => (account ? null : 'Needs the Apple Developer Program, $99 a year.'),
    },
  ],
  android: [
    {
      title: 'Expo Go',
      how: 'Run `npx expo start` and scan the QR code.',
      who: () => 'Only you, while your computer runs the dev server.',
      cost: 'Free',
      needs: () => null,
    },
    {
      title: 'Your own build on your phone',
      how: 'Install Android Studio, plug in your phone, and run `npx expo run:android --device`.',
      who: () => 'Only you.',
      cost: 'Free',
      needs: () => null,
    },
    {
      title: 'A link with Expo Build',
      how: 'Run `eas build --platform android --profile preview`, and share the link. It installs an APK.',
      who: () => 'Anyone with the link. They accept a warning for apps from outside Google Play.',
      cost: 'Free: the free Expo plan has 15 Android builds',
      needs: () => null,
    },
    {
      title: 'Google Play internal testing',
      how: 'Run `eas build --platform android`, then `eas submit --platform android`, and add testers in Play Console.',
      who: () => 'Up to 100 testers, by email.',
      cost: 'Google Play Console, $25 once',
      needs: ({ account }) => (account ? null : 'Needs a Google Play Console account, $25 once.'),
    },
    {
      title: 'Google Play',
      how: 'Submit with `eas submit`, and pass Google review. We do this in "Ship to the stores".',
      who: () =>
        'Everyone. A new personal account first needs a closed test, with 12 testers for 14 days.',
      cost: 'Google Play Console, $25 once',
      needs: ({ account }) => (account ? null : 'Needs a Google Play Console account, $25 once.'),
    },
  ],
};

// Choose your own adventure: pick a phone, a computer, and an account, and see
// every way to get your app onto a phone, what it costs, and who can install it.
export function ShareYourApp() {
  const { c, isDesktop } = useTheme();
  const [answers, setAnswers] = useState<Answers>({
    phone: 'iphone',
    computer: 'mac',
    account: false,
  });
  const set = (change: Partial<Answers>) => setAnswers((current) => ({ ...current, ...change }));
  const isIphone = answers.phone === 'iphone';

  return (
    <View style={[styles.box, { borderColor: c.rule, padding: isDesktop ? 32 : 20 }]}>
      <View style={{ gap: isDesktop ? 24 : 20 }}>
        <Question
          label="Which phone do you want your app on?"
          value={answers.phone}
          options={[
            { value: 'iphone', label: 'iPhone' },
            { value: 'android', label: 'Android' },
          ]}
          onChange={(phone) => set({ phone })}
        />
        <Question
          label="Which computer do you have?"
          value={answers.computer}
          options={[
            { value: 'mac', label: 'A Mac' },
            { value: 'other', label: 'Windows or Linux' },
          ]}
          onChange={(computer) => set({ computer })}
        />
        <Question
          label={
            isIphone
              ? 'Are you in the Apple Developer Program? ($99 a year)'
              : 'Do you have a Google Play Console account? ($25 once)'
          }
          value={answers.account ? 'yes' : 'no'}
          options={[
            { value: 'yes', label: 'Yes' },
            { value: 'no', label: 'Not yet' },
          ]}
          onChange={(value) => set({ account: value === 'yes' })}
        />
      </View>

      <View style={[styles.rule, { backgroundColor: c.rule }]} />

      <View role="list" aria-label="Ways to get your app onto a phone" style={styles.routes}>
        {routes[answers.phone].map((route) => (
          <RouteRow key={route.title} route={route} answers={answers} />
        ))}
      </View>

      {!isIphone ? (
        <Text style={[styles.note, { color: c.muted }]}>
          Your computer does not matter for Android: Android Studio runs on Mac, Windows, and Linux.
          Google is adding developer checks for apps installed from outside Google Play, starting in
          four countries in September 2026, and everywhere in 2027.
        </Text>
      ) : null}
    </View>
  );
}

function Question<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  const { c } = useTheme();
  return (
    <View style={styles.question}>
      <Text style={[styles.questionLabel, { color: c.text }]}>{label}</Text>
      <View role="radiogroup" aria-label={label} style={styles.options}>
        {options.map((option) => (
          <Option
            key={option.value}
            label={option.label}
            selected={option.value === value}
            onPress={() => onChange(option.value)}
          />
        ))}
      </View>
    </View>
  );
}

function Option({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const { c } = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      role="radio"
      aria-checked={selected}
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      onFocus={(event) => setFocused(isFocusVisible(event))}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.option,
        {
          borderColor: selected ? c.accent : c.outline,
          backgroundColor: selected ? c.accent : 'transparent',
          opacity: pressed ? 0.8 : 1,
        },
        focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
      ]}
    >
      <Text style={[styles.optionText, { color: selected ? c.bg : c.text }]}>{label}</Text>
    </Pressable>
  );
}

function RouteRow({ route, answers }: { route: Route; answers: Answers }) {
  const { c } = useTheme();
  const missing = route.needs(answers);
  const open = missing === null;

  return (
    <View role="listitem" style={styles.route}>
      <View style={[styles.mark, { borderColor: open ? c.accent : c.outline }]}>
        {open ? <CheckIcon color={c.accent} size={14} /> : null}
      </View>
      <View style={styles.routeBody}>
        <Text style={[styles.routeTitle, { color: open ? c.text : c.muted }]}>{route.title}</Text>
        {open ? (
          <>
            <RichText text={typeof route.how === 'string' ? route.how : route.how(answers)} />
            <Detail label="Who can install it" text={route.who(answers)} />
            <Detail
              label="Cost"
              text={typeof route.cost === 'string' ? route.cost : route.cost(answers)}
            />
          </>
        ) : (
          <Text style={[styles.body, { color: c.muted }]}>{missing}</Text>
        )}
      </View>
    </View>
  );
}

function Detail({ label, text }: { label: string; text: string }) {
  const { c } = useTheme();
  return (
    <Text style={[styles.body, { color: c.text }]}>
      <Text style={[styles.detailLabel, { color: c.muted }]}>{label}: </Text>
      {text}
    </Text>
  );
}

function RichText({ text }: { text: string }) {
  const { c } = useTheme();
  return (
    <Text style={[styles.body, { color: c.text }]}>
      {splitLinks(text).map((part, index) =>
        part.code ? (
          <InlineCode key={index} text={part.text} size={15} />
        ) : emphasisFont(part) ? (
          <Text key={index} style={{ fontFamily: emphasisFont(part) }}>
            {part.text}
          </Text>
        ) : (
          part.text
        ),
      )}
    </Text>
  );
}

const styles = StyleSheet.create({
  box: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 12,
    gap: 28,
  },
  question: {
    gap: 10,
  },
  questionLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    lineHeight: 22,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    borderWidth: 1.5,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 16,
    outlineOffset: 2,
  },
  optionText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
  },
  rule: {
    height: 1,
  },
  routes: {
    gap: 22,
  },
  route: {
    flexDirection: 'row',
    gap: 14,
  },
  mark: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  routeBody: {
    flex: 1,
    gap: 6,
  },
  routeTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 17,
    lineHeight: 24,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 23,
  },
  detailLabel: {
    fontFamily: fonts.bodyMedium,
  },
  note: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
  },
});

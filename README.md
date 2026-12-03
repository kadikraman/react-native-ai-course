# React Native v4 Course

The website for **React Native in the Age of AI**, a two day workshop by Kadi Kraman.

Workshop page: https://master.dev/workshops/react-native-v4/

## The goal

Go from app idea to the App Store, Google Play, and the web, with Expo and AI coding agents.

AI coding agents now write most of the code in many projects, but you are still responsible for what ships. The workshop teaches the mobile concepts, tooling, and release process you need to direct an agent, review its output, and catch the problems it misses. It is not about prompt writing.

- Day one: plan your own app idea, set up your agent, learn how React Native and Expo work, and build a full loop from idea to a testable app on iOS, Android, and the web.
- Day two: polish and test the app, prepare for store review, ship to TestFlight, the App Store, and Google Play, and update and monitor the app after launch.

## Format

- Two full days, high intensity
- Hands-on: you build your own app as we go
- Prerequisites: coding experience in any language, an AI coding agent, Node.js, a free Expo account, and a physical iPhone or Android device. Submitting to the stores needs a Google Play Console account or the Apple Developer Program.

## Relationship to v3

This is a full reimagining, not an update. The v3 course was a step by step tutorial. v4 centres on agentic development and shipping.

## Repository layout

- `src/` - the course website, an Expo Router app for web
- `skills/` - agent skills that students install in their own app, such as `app-plan`
- `AGENTS.md` - instructions for AI coding agents working in this repo
- `CONTRIBUTING.md` - how to report a problem or send a fix

The workshop app is not in this repo. It is coded live during the workshop.

## Website

The website is an Expo Router app for web, exported as a static site. The home page shows the course as a journey of sections, about one per agenda session, in one line. Each section opens its own page at `/<slug>`, and the site has a light and a dark mode.

- `bun install` installs dependencies
- `bun run web` starts the dev server
- `bun run build` exports the static site to `dist/`

The section copy is in `src/sections.ts`. Colors, fonts, and sizes are in `src/theme.ts`.

# fitStreak

fitStreak is an Expo and React Native prototype for planning track workouts. It pairs a dashboard for the day's plan and weekly progress with a session builder for sprint and jump training.

## What you can try

- **Home** shows a sample training plan, weekly progress and a streak count.
- **Workout** opens a session builder where you can choose an event, add sets and enter distances, repetitions, recovery and split times.
- **Profile** is a placeholder for a future athlete profile.

Dashboard data is hard-coded, and session entries are kept in memory.

## Run locally

Install Node.js and npm, then run these commands from the repository root to start the web preview.

```sh
npm ci
npm run web
```

Open `/home/page` on the local URL printed by Expo. To launch the app in an iOS simulator or Android emulator, run `npm start` and use the Expo terminal menu.

Run `npx expo export --platform web` to generate a static build in `dist/`.

## Repository layout

| Folder | Contents |
| --- | --- |
| [app/](app/) | Expo Router layouts, screens and tabs |
| [components/](components/) | Dashboard cards, workout controls and shared views |
| [constants/](constants/) | Light and dark theme colors |
| [styles/](styles/) | Workout screen styles |
| [assets/](assets/) | App icons, splash image and font |

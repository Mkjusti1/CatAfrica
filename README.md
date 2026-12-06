# CatAfrica

Catholic prayer, music and art app for Africa. Built as a website first (Next.js, installable as a PWA), then wrapped as Android and iOS apps with Capacitor.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

- `app/page.tsx` — home screen
- `app/mass`, `app/prayer`, `app/media`, `app/art` — section pages (placeholders listing planned features)
- `components/BottomNav.tsx` — Home, Mass, Prayer, Media, Art
- `lib/sample-data.ts` — sample content to replace with a database
- `public/manifest.webmanifest` — PWA manifest

## Before launch

- The Gospel quote is a short paraphrase for layout. Use an approved lectionary text and check licensing for Mass readings.
- Song and artwork names are placeholders. Get permission for any music and art.
- Add PNG icons (192 and 512 px) for the PWA manifest.

## Roadmap

1. Home screen (done)
2. Mass: readings, order of the Mass, liturgical calendar
3. Prayer: interactive rosary, devotions, novenas
4. Media and Art with an admin upload screen
5. PostgreSQL content layer
6. Service worker for offline use and push reminders
7. Capacitor wrapper for the Play Store and App Store

# Santa’s Wishlist

A browser-only Christmas wishlist built with React, Vite, JavaScript and plain CSS.

## Setup

Install Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build, run `npm run build`, then `npm run preview` to serve the output locally. Run the data tests with `npm test`.

## Features

- Add, edit, delete and undo gifts with rupee prices, categories and priorities
- Star Most Wanted gifts to pin them above other gifts
- Search, filter and sort the wishbook
- Track the total against an editable budget
- Check daily good deeds to move the nice meter
- Send a wishbook through an animated envelope and receive a personalized Santa letter
- See a date-based Christmas countdown and optionally enable gentle chimes
- Load sample gifts from the empty state

Gifts, budget, daily deeds and the sound preference are saved in the browser’s localStorage. Data stays in that browser and can be removed through its site-data settings. Sending to Santa is a local animation and letter, with no external delivery.

The interface supports keyboard navigation, native modal dialogs and reduced motion. Plus Jakarta Sans and Inter are loaded from Google Fonts when available, with system fallbacks for offline use. Icons use Lucide React.

## Animation

Motion handles interface transitions and canvas-confetti handles celebrations. Reduced-motion preferences skip the flight and typing sequence and suppress confetti.

To check reduced-motion behavior during development, open `/tests/reduced-motion.html` on the Vite server. This fixture uses in-memory data.

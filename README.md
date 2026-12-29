# Happy New Year, My Neha ❤️

## Put it online (quickest)
1. Unzip the project. The `dist` folder is already built.
2. Sign in (free) at https://app.netlify.com, then open https://app.netlify.com/drop
3. Drag the `dist` folder onto the page. Copy the link and send it to her.

Anyone with the link can see the photos. Don't post it publicly.

## Run on your PC (Node 20.19+ or 22.12+)
    npm install
    npm run dev      # open the shown address; the Network address works on your phone (same Wi-Fi)
    npm run build    # creates dist/

## Deploy from source
- Vercel: push to a PRIVATE GitHub repo, import at vercel.com/new (Vite is auto-detected).
  Or run `npx vercel --prod` in this folder.
- Netlify: import the repo; build command `npm run build`, publish directory `dist`.

## Edit
- All text, quiz, letters, reasons, dreams, gifts, timeline: `src/data/config.js`
- Photos: put `name.webp` (about 1400px) and `name-sm.webp` (about 640px) in `public/photos/`, then use `name` in config.
- Music: put `song.mp3` in `public/` and set `musicSrc: 'song.mp3'`. Use only music you're allowed to share.

## Structure
    src/data/config.js   your content
    src/sections/        page sections
    src/games/           quiz engine and mini games
    src/components/      countdown, fireworks, sparkles, modal, controls
    src/lib/sound.js     built-in music and sound effects
    public/photos/       your photos (resized, location data removed)

# About Listenoop

This React project contains the standalone promotional page and clip simulator. The sample audio, waveform, and clip boundaries are prepared in advance. The site only plays and edits these clips.

- Install dependencies with `npm ci`.
- Run `npm run dev` to work on the page.
- Run `npm run build` to generate the static site in `docs/`.
- Run `npm run sync:native` to build and refresh the interactive guide bundled by iOS and Android.
- The editable React files are in `src/`. “Like this?” contains the interactive simulator, before the Listenoop introduction. Share the demo directly by appending `#demo` to the site URL.
- Set the `listenoop-app-store-url` and `listenoop-google-play-url` meta tags in the root `index.html` when the corresponding public listings are available. Rebuild after editing them. The English demo uses an 18.2-second excerpt from the bundled American English MP3, with attribution in `public/music/american-english-example-credits.txt`. Keep `public/privacy.html` in sync with the published mobile privacy policy.

To keep the React source out of a public GitHub repository, upload only the contents of `docs/` to a separate Pages repository. Include `.nojekyll` and choose the repository root as the publishing source. The public site includes minified JavaScript for the interactive demo.

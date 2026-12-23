# About Listenoop

This React project contains the standalone promotional page and clip simulator. The sample audio, waveform, and clip boundaries are prepared in advance. The site only plays and edits these clips.

- Install dependencies with `npm ci`.
- Run `npm run dev` to work on the page.
- Run `npm run build` to generate the static site in `docs/`.
- Run `npm run sync:native` to build and refresh the interactive guide bundled by iOS and Android.
- The editable React files are in `src/`. “Like this?” contains the interactive simulator, before the Listenoop introduction.
- Set the `listenoop-app-url` meta tag in the root `index.html` to show the Open player link. Rebuild after editing it.

To keep the React source out of a public GitHub repository, upload only the contents of `docs/` to a separate Pages repository. Include `.nojekyll` and choose the repository root as the publishing source. The public site includes minified JavaScript for the interactive demo.

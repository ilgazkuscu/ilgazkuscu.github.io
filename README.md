# Ilgaz Kuscu, research and portfolio

Source for [ilgazkuscu.github.io](https://ilgazkuscu.github.io), built on the Colorlib Rezume template.

- `content.js` holds every piece of text on the site: papers, projects, resume, slide decks and paper pages.
- `build.js` turns it into `index.html`, the project decks `p/<id>.html` and the paper pages `p/paper-<id>.html`.
- `signalos/` is the separate SignalOS page.

Edit `content.js`, then run `npm run build` and commit the generated files. `npm test` rebuilds and fails if the committed HTML is out of date.

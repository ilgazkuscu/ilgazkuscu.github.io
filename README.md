# Ilgaz Kuscu, research and portfolio

Source for [ilgazkuscu.github.io](https://ilgazkuscu.github.io), built on the Colorlib Rezume template.

- `content.js` holds every piece of text on the site: papers, projects, resume, slide decks and paper pages.
- `build.js` turns it into `index.html`, the project decks `p/<id>.html` and the paper pages `p/paper-<id>.html`.
- `signalos/` is the separate SignalOS page.

To change any text, edit `content.js` on GitHub (pencil icon) and commit. The deploy workflow runs `node build.js` and publishes the result, so the generated HTML does not need to be committed by hand.

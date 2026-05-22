# TRAWOW Interactive Webbook

This is a single-page interactive webbook built from the supplied TRAWOW sales deck.

## Run Locally

Open the folder in a static web server. For example:

```powershell
python -m http.server 3000
```

Then visit:

```text
http://localhost:3000/
```

## Structure

- `index.html` - app shell and navigation anchors
- `styles.css` - responsive layout, deck framing, transitions, and interaction styles
- `script.js` - section rendering, navigation, counters, product slider, and testimonial highlighting
- `assets/pages/` - high-resolution rendered PDF pages
- `assets/brand/` - original TRAWOW logo crop from the PDF

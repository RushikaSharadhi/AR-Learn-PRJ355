# AR Learn — Review 3 Prototype

This is the browser-based prototype for **PRJ_355 AR-Based Learning Application**. It has six categories—Human, Animals, Solar System, Buildings, Flower, and Vegetables—with model selection, AR launch, 3D exploration, information, quizzes, and scores.

## Project files

- `index.html` and `app.js` — responsive interface, model selection, AR launch, lessons, quizzes, and scoring.
- `models/` — bundled Solar System GLB models and textures, downloaded Human Body, Heart, Cat, Dog, House, Sunflower, Tomato, and Onion models, plus earlier illustrative plant models.
- `tools/generate_models.py` — builds the Solar System GLB files.
- `tools/generate_plants.py` — builds the illustrative Tomato and Onion GLB files and retained earlier plant models.
- `tools/generate_prototype_models.py` — retained generator for the earlier simplified prototype models.
- `tools/build_earth_texture.py` and `models/textures/country-boundaries.geojson` — Earth country-outline map source and build script.
- `ASSET_CREDITS.md` — model, texture, data, and software credits.
- `PROJECT_OVERVIEW.md`, `REVIEW1_ALIGNMENT.md`, and `START_HERE.md` — project and run notes.

## Run from VS Code

1. Open the `OrbitLab` folder in VS Code.
2. Open **Terminal → New Terminal**.
3. Run `py -m http.server 8000` (or `python -m http.server 8000` if `py` is unavailable).
4. Keep the terminal open and open `http://localhost:8000` on the laptop.

For a phone on the same Wi-Fi, use the laptop's Wi-Fi IPv4 address and port 8000. Local HTTP is for previewing the page and models; use the HTTPS site for AR.

## Use AR on a phone

After deploying the latest project to an HTTPS site, choose any category and model, then tap **Open AR camera**. The current Netlify site remains unchanged until the updated project is deployed.

- **Android:** open the site in Chrome on an ARCore-supported phone with Google Play Services for AR installed and updated. The viewer is configured to use WebXR or Google Scene Viewer.
- **iPhone:** open the site in Safari. The viewer is configured to use Apple AR Quick Look.

Human Body, Heart, Cat, Dog, House, Sunflower, Tomato, and Onion use locally bundled Sketchfab GLBs. All bundled models use the app's `<model-viewer>` AR flow. Physical AR testing with compatible Android hardware is still needed; configuration alone does not confirm a device test.

## Prototype limits

The downloaded Human Body, Heart, Cat, Dog, and House models are bundled under their Creative Commons Attribution licenses; see `ASSET_CREDITS.md`. The Human Body and Heart models are for learning and are not medical diagnostic tools. Earth has an optional external Sketchfab reference link, but its AR model remains the bundled local Earth GLB.

This is a web prototype, not the proposed native Unity, C#, AR Foundation, and ARCore application. The `<model-viewer>` library loads from a CDN, so the page needs internet access to load that viewer.

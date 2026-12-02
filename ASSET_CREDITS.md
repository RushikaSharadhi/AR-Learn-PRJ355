# Asset credits and sources

## Solar System models and Earth map

- Mercury, Venus, Mars, Jupiter, Saturn, Uranus, and Pluto use NASA/JPL planetary map images from the [Planetary Maps and Images](https://maps.jpl.nasa.gov/) collection. Their textures are bundled and embedded in the local GLB models.
- Earth uses NASA Earth Observatory's [Blue Marble: Next Generation base map](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/), with approximate country outlines from [Natural Earth](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson). Country outlines are for learning and are not a legal boundary source.
- The Sun and Moon demo spheres use generated illustrative textures. Saturn's ring mesh is generated for this prototype.

## Bundled prototype models

The Human Body, Heart, Cat, Dog, and House selections use downloaded Sketchfab GLB files. The other files in this table are older prototype models kept as backups:

| File | Model |
| --- | --- |
| `human-body-backup.glb` | Previous simplified full-body human figure (backup; not selected) |
| `heart-backup.glb` | Previous simplified heart illustration (backup; not selected) |
| `cat-backup.glb` | Previous stylized cat (backup; not selected) |
| `dog-backup.glb` | Previous stylized dog (backup; not selected) |
| `house-backup.glb` | Previous open-front house showing two interior spaces (backup; not selected) |

## Human, Animal, and Building models

The Human Body, Heart, Cat, Dog, and House selections bundle their downloaded models locally and use the app's AR viewer.

`models/human-body.glb` — Realistic Human Body 3D Model by fahad_khan, licensed under [Creative Commons Attribution](https://creativecommons.org/licenses/by/4.0/). The GLB is bundled for local 3D and AR viewing.

`models/heart.glb` — Human Heart 3D Model by Mesh-Magnet, licensed under [Creative Commons Attribution](https://creativecommons.org/licenses/by/4.0/). The GLB is bundled for local 3D and AR viewing.

`models/cat.glb` — Cat in Motion 3d model free by iRahulRajput, licensed under [Creative Commons Attribution](https://creativecommons.org/licenses/by/4.0/). The GLB is bundled for local 3D and AR viewing. [Sketchfab model](https://sketchfab.com/3d-models/cat-in-motion-3d-model-free-baa1120483c844e6bce9744f3f868c63). The original file is about 30 MB and may load slowly on mobile connections.

`models/dog.glb` — Realistic Terrier Dog - Game Ready Asset by 3Dima, licensed under [Creative Commons Attribution](https://creativecommons.org/licenses/by/4.0/). The GLB is bundled for local 3D and AR viewing. [Sketchfab model](https://sketchfab.com/3d-models/realistic-terrier-dog-game-ready-asset-51f498df96c049cbb9e600b0a88c5838).

`models/house.glb` — Realistic House (With Interior) by Blender Studio, licensed under [Creative Commons Attribution](https://creativecommons.org/licenses/by/4.0/). The GLB is bundled for local 3D and AR viewing. [Sketchfab model](https://sketchfab.com/3d-models/realistic-house-with-interior-c57c2019e5c84e1a8cd0c37c5b87b7ec). The original file is about 25 MB and may load slowly on mobile connections.

## Flower and vegetable models

`models/sunflower.glb` — Sunflower by Beeptea, downloaded from Sketchfab under its Free Standard license. It is bundled locally for 3D and AR viewing. [Sketchfab model](https://sketchfab.com/3d-models/sunflower-3a09a0a4b6ed444c9228707c1cd4f7b7).

`models/tomato.glb` — 4K Tomato Photogrammetry 3D Model - Low poly by Tayfun Özen, licensed under [Creative Commons Attribution](https://creativecommons.org/licenses/by/4.0/). Bundled locally for 3D and AR viewing. [Sketchfab model](https://sketchfab.com/3d-models/4k-tomato-photogrammetry-3d-model-low-poly-e569c4763db04a32b2bc23361b82b3f0). The downloaded GLB is about 46 MB and may load slowly on mobile connections.

`models/onion.glb` — Onion low poly by 3DSCANPRO, licensed under [Creative Commons Attribution](https://creativecommons.org/licenses/by/4.0/). Bundled locally for 3D and AR viewing. [Sketchfab model](https://sketchfab.com/3d-models/onion-low-poly-d45c048951e24bd9ab18d75fb4ce9799). The downloaded GLB is about 10 MB.

The earlier illustrative flowering-plant and carrot models remain in the folder but are not used by the current categories.

The Earth lesson also includes an optional link to the [Realistic Earth Planet by PixelMotion4096](https://sketchfab.com/3d-models/realistic-earth-planet-072ccdc6820c4cb698349d9b71089269), which opens on Sketchfab and is not used by the app's AR viewer.

## Educational fact sources

- NASA, [About the Planets](https://science.nasa.gov/solar-system/planets/) and [Pluto facts](https://science.nasa.gov/dwarf-planets/pluto/): planet count and Pluto's dwarf-planet classification.
- NASA, [Mercury facts](https://science.nasa.gov/mercury/facts/), [Venus facts](https://science.nasa.gov/venus/venus-facts/), [Earth facts](https://science.nasa.gov/earth/facts/), [Mars facts](https://science.nasa.gov/mars/facts/), [Jupiter facts](https://science.nasa.gov/jupiter/jupiter-facts/), [Uranus facts](https://science.nasa.gov/uranus/facts/), and [Neptune facts](https://science.nasa.gov/neptune/facts/).
- NASA, [Solar System temperatures](https://science.nasa.gov/resource/solar-system-temperatures/) and [Saturn ring facts](https://science.nasa.gov/resource/saturns-rings-2/).

## Software dependency

The web prototype loads Google's `<model-viewer>` web component from the [unpkg CDN package](https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js). An internet connection is needed to load the 3D viewer library. The GLB learning models themselves are bundled locally.

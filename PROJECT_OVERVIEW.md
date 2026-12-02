# PRJ_355 — AR-Based Learning Application

**Review 1 working prototype:** AR Learn · multi-category lessons  
**Category:** Software · **Difficulty:** Medium · **SDG:** 4 — Quality Education

## Problem statement

Traditional lessons often rely on textbooks and two-dimensional pictures, which can make some complex concepts difficult to visualise. The proposed mobile AR learning application uses interactive 3D models to make lessons more visual and engaging. Learners can place a model in their surroundings, inspect it, read information, and answer a quiz.

## Project objectives

- Let learners choose an educational category from the home screen.
- Detect a surface and place a selected 3D model in the learner's surroundings.
- Let learners rotate, scale, and explore models.
- Present labels and short educational descriptions alongside the model.
- Check understanding with a quiz, show a score, and offer another attempt.

## Review 1 application flow

**Home → Category → AR Camera → 3D Model → Information → Quiz → Result**

1. **Home:** choose Human, Animals, Solar System, or Buildings.
2. **Category:** select a model from Human, Animals, Solar System, or Buildings. Solar System includes the Sun, eight planets, and Pluto (labeled a dwarf planet).
3. **AR Camera:** find a flat surface and place the selected model.
4. **3D Model:** rotate and zoom to explore it.
5. **Information:** review model labels and lesson facts.
6. **Quiz:** answer four questions about the selected model.
7. **Result:** see the score, retry, or return to the model list.

## Review 1 design direction

The interface follows the supplied mockup: dark navy backgrounds, blue as the primary action colour, orange accents, Inter-style sans-serif typography, and simple line-style controls. All four categories open lesson content. Solar System objects are bundled locally. Human Body, Heart, Cat, Dog, and House use their original detailed Sketchfab models.

## Architecture

| Stage | Purpose |
| --- | --- |
| User | Learner opens and navigates the application. |
| Mobile app UI | Home and category selection. |
| AR camera | Reads the live camera view for AR placement. |
| AR Foundation + platform provider | Connects app logic to device AR tracking. |
| Surface detection | Finds a stable real-world surface. |
| 3D model placement | Places the selected learning model. |
| User interaction | Supports rotate, scale, and inspection. |
| Information | Shows labels and educational descriptions. |
| Quiz | Collects answers about the selected learning topic. |
| Score / result | Shows the score and offers retry or another topic. |

## Software and hardware in the Review 1 deck

**Proposed implementation stack:** Unity for the mobile app, C# for application logic, AR Foundation for AR features, Google ARCore for Android support, Blender or existing 3D models for educational content, Android Studio / Android SDK for Android deployment, and Figma for UI design.

**Hardware listed:** laptop/PC, Android smartphone, mobile camera, and internet access.

## Current prototype status and platform constraint

The files in this folder are a **clickable web prototype of the review flow**, authored on Windows. They use HTML, CSS, JavaScript, bundled Solar System GLB models, `<model-viewer>`, and Sketchfab-hosted detailed Human Body, Heart, Cat, Dog, and House models. The Solar System GLBs use Android WebXR / Scene Viewer and iPhone Apple AR Quick Look. The other five models request AR through Sketchfab's viewer API; whether it opens depends on each model publisher, Sketchfab, browser, and device. Android AR needs a secure HTTPS origin and compatible hardware. This is **not a Unity/C#/AR Foundation/ARCore Android build**, and physical Android AR still needs testing on a compatible device.

The review deck specifies Android and ARCore. The supplied iPhone 17 uses Apple's AR platform, so it cannot run an ARCore Android build. To complete the implementation exactly as specified, use an Android ARCore-compatible phone for testing. A native Unity iPhone build requires a macOS/Xcode build step; the Windows laptop can author the project but cannot complete that local iPhone build by itself.

## Review 1 progress

- App flow and screen names follow the review deck.
- The home screen includes the four listed categories.
- Solar System lessons cover the Sun, eight planets, and Pluto; Pluto is identified as a dwarf planet.
- Human, Animals, and Buildings categories use the original detailed Sketchfab Human Body, Heart, Cat, Dog, and House models, with model-specific information and quizzes.
- Earth uses NASA's Blue Marble surface map with approximate country boundaries and a country/capital explorer.
- The demo includes Android WebXR / Scene Viewer and iPhone Quick Look for bundled Solar System GLBs, Sketchfab AR requests for Human Body, Heart, Cat, Dog, and House, interactive model rotation/zoom, quiz scoring, and retry.
- Remaining implementation work: test hosted AR on an ARCore-compatible Android phone; build the Unity/AR Foundation/ARCore version if the review requires a native app; and document device-test results.

## Timeline shown in the Review 1 deck

| Milestone | Date / target shown in deck |
| --- | --- |
| Review 0 | Aug 10–14 · title and abstract |
| Review 1 | Aug 29 · literature, design, and Gantt chart |
| Review 2 | Sep 12 · 30% completion |
| Review 3 | Oct 24 · 80% completion |
| Expo | Nov 14 · exposition and poster |
| Review 4 | Nov 28 · final report and viva |

## References listed in the Review 1 deck

The supplied deck lists literature on AR in education, including studies by Chang et al. (2022), Koumpouros (2024), Sakr and Abdullah (2024), Mohammadhossein et al. (2024), Vidak et al. (2024), Lu et al. (2025), Zhang et al. (2025), and Koç and Kanadlı (2025). Use the bibliography slides in the supplied Review 1 presentation for the full citations.

## Repository note

The Review 1 presentation lists this GitHub repository and says it should have public access: [AR-Based-Learning-Application](https://github.com/MA-Sonali-Rao/AR-Based-Learning-Application.git). This local prototype has not been pushed to that repository.

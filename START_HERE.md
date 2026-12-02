# Start here — AR Learn

## Open in VS Code

1. Extract the project ZIP and keep the `OrbitLab` folder intact.
2. In VS Code, choose **File → Open Folder** and select `OrbitLab`.
3. Choose **Terminal → New Terminal**.
4. Enter `py -m http.server 8000` and press Enter. If Windows says `py` is not recognized, use `python -m http.server 8000`.
5. Leave the terminal running. On the laptop, open `http://localhost:8000`.

## Open AR on a phone

For the published version, open **https://arbasedlearningapp.netlify.app/** on the phone. Choose a model and tap **Open AR camera**.

- Android: use Chrome on an ARCore-supported phone, with Google Play Services for AR installed and updated.
- iPhone: use Safari.

Solar System models use bundled GLB files. Human Body, Heart, Cat, Dog, and House restore the earlier detailed Sketchfab models. The app requests Sketchfab AR for each selection, but AR availability depends on the publisher, Sketchfab, browser, and phone. This configuration has not been physically tested on every phone.

## Phone preview from the laptop

1. Connect both devices to the same Wi-Fi or personal hotspot.
2. Find the laptop's Wi-Fi IPv4 address with `ipconfig`.
3. In the phone browser, open `http://LAPTOP-IP:8000`, replacing `LAPTOP-IP` with the displayed IPv4 address.
4. Keep the laptop awake and the terminal server running.

Local HTTP is intended for page preview; use the hosted HTTPS site for phone AR. Some campus Wi-Fi networks block devices from connecting to each other.

Demo: mediapipe avatars (single-user prototype)

How to run locally:
1. From the workspace root, start a simple static server. If you have npm:
   npx http-server ralph/sprints/r-260215-01-mediapipe-avatars/demo -c-1
   or
   python3 -m http.server --directory ralph/sprints/r-260215-01-mediapipe-avatars/demo 8000
2. Open http://localhost:8080 (http-server) or http://localhost:8000 in Chrome.
3. Click Start Demo, allow camera access. The demo currently loads a placeholder RPM GLB URL — replace the URL in app.js with a real Ready Player Me GLB for a working avatar.

Notes:
- This is a scaffold: it includes Three.js + Kalidokit import and camera capture. Next step is to integrate MediaPipe Holistic and map landmarks to avatar bones via Kalidokit.

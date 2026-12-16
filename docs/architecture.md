# KongFit architecture

KongFit is a self-contained HTML application. Its CSS, UI, procedural 3D geometry, WebGL2 rendering and JavaScript interaction logic live in `index.html`. No dependency install, API or server-side services are required.

- `index.html`: current V2.0.1 app and editable source.
- `baseline/v1.html`: historical V1 reference, not the current deployment.
- `tests/test-world.js`: mock DOM/Canvas/WebGL logic and geometry regression tests.
- `tests/*txt`: original archive's recorded results and verification limits.
- `iron-house-3d-v2.0.1-source.zip`: preserved original release archive.

The gym uses shared spatial metadata for movement, mouse picking and camera avoidance, plus equipment training state machines and procedural animations. Collision geometry is broad-phase; precise contact and real-GPU visual acceptance remain open work. NPCs are rule-driven, not LLM agents. Virtual loads, repetitions and calories do not represent real exercise measurements.

## Running and testing

Open `index.html` in a WebGL2 browser or serve the root with `python -m http.server 8000`. Then run `node tests/test-world.js index.html` for logic regression. Test actual rendering and interactions separately on a real GPU.

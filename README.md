**English** | [中文](README.zh.md)

<div align="center">

# 🏋️ KongFit — Iron House 3D

### A real-time 3D virtual gym, right in your browser.

Walk in. Pick up the barbell. Get on the treadmill.
No install, no backend, no account, no API key — just open it in your browser and train.

![License](https://img.shields.io/badge/License-MIT-green)
![Version](https://img.shields.io/badge/version-2.0.1-orange)
![WebGL2](https://img.shields.io/badge/WebGL2-required-blue)
![No dependencies](https://img.shields.io/badge/dependencies-none-brightgreen)
![Real-time 3D](https://img.shields.io/badge/real--time-3D-red)

</div>

---

## Why KongFit?

Most fitness apps show you numbers. KongFit shows you the gym.

It is a real-time 3D training space built around the thing lifters actually care about: **the equipment, the movement, and the loop of a real workout.** Characters move through the floor, machines respond mechanically to the people using them, and signature lifts — treadmill running and barbell bench press — are built as complete training loops, not decorations.

And getting in is effortless: **open your browser and walk in.** No client download, no installation wait.

## ✨ Highlights

- **Real-equipment training** — V2.0.1 focuses on authentic gym machines with mechanical linkage between the athlete and the equipment.
- **Complete training loops** — treadmill and barbell bench press are implemented end to end, from approach to execution.
- **Living gym floor** — animated characters, collision handling, and camera work designed to keep the space feeling occupied, not empty.
- **Zero setup** — no dependencies, no server, no sign-up. If your browser supports WebGL2, you are already equipped.
- **Versioned and verifiable** — the release archive includes the runnable build, the V1 rollback baseline, test scripts, test results, and handover notes.

## 🚀 Quick Start

**[Play KongFit online](https://xiaoguaishou012-cmd.github.io/kongfit/)** — no download needed.

Clone or download this repository, then open [`index.html`](./index.html) in a WebGL2-capable Chrome or Edge browser.

```bash
git clone https://github.com/xiaoguaishou012-cmd/kongfit.git
cd kongfit
python -m http.server 8000
```

Open http://localhost:8000/ in your browser.

### Original archived build

1. Download [`iron-house-3d-v2.0.1-source.zip`](./iron-house-3d-v2.0.1-source.zip) from this repository.
2. Unzip it.
3. Open `铁馆3D_V2.0.1_真实器械训练版.html` in a WebGL2-capable Chrome or Edge.

If your browser restricts local `file://` pages, serve the folder instead:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000/铁馆3D_V2.0.1_真实器械训练版.html
```

That's it. No build step. No `npm install`. No keys.

## Development & contribution

The editable source is [`index.html`](./index.html); the original V1 baseline remains in [`baseline/v1.html`](./baseline/v1.html). The full archive is preserved without modification.

Run `node tests/test-world.js index.html` (Node.js 22+). The automated workflow checks JavaScript syntax and mock logic regressions on pushes and pull requests. See [architecture](docs/architecture.md), [contributing](CONTRIBUTING.md), and [changelog](CHANGELOG.md). Contributions are MIT-licensed. Virtual training data is simulation only, not actual exercise measurements.

## 📦 What's in the archive?

| File | What it is |
| --- | --- |
| V2.0.1 runnable build | The complete training floor, current version |
| V1 original build | Rollback baseline, kept for comparison |
| Node.js test scripts | Syntax checks and logic regression tests |
| `tests/test-results-v2.0.1.txt` | Logic test results for this release |
| `tests/browser-test-log-v2.0.1.txt` | Browser test log and known verification limits |
| Handover docs & release notes | How the project evolved and where it goes next |

Archive integrity: 234,921 bytes · SHA-256 `2d9f50226c3b6ed150bf67ec2c77ef9563ea044bff4049a804450a3a970af7d4`

## 🧭 Project Status

KongFit V2 is an incremental evolution of the V1 gym — same space, deeper simulation. Current priorities:

- Character movement quality inside the gym
- Mechanical linkage between athletes and machines
- Collision and clipping fixes
- Camera behavior
- Treadmill and bench-press training loops

City-scale expansion is intentionally paused. The gym comes first.

**Honest status:** Node.js syntax and logic regression tests pass. The hosted demo has been smoke-tested in Chrome: initial 3D scene rendered and the 50-machine equipment menu opened. Full visual acceptance on a real GPU — rendering quality, movement naturalness, clipping — is still pending, and the test log in the archive says exactly where verification stopped. We would rather tell you that than oversell a screenshot.

## 🛠️ Built With

- WebGL2 real-time 3D rendering
- Runs in real time in the browser — no client install, no backend
- Node.js for automated logic testing

## 📍 Roadmap

- [ ] Real-GPU visual acceptance pass
- [ ] More equipment with full training loops
- [ ] Richer character animation and interaction
- [ ] City expansion beyond the gym walls

---

<div align="center">

**KongFit — the gym is open. Come lift.**

</div>

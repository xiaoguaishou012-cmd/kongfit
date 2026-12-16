# Contributing to KongFit

Contributions to the browser-based virtual gym are welcome.

1. Open an issue describing the problem or proposal (include browser, OS, and reproduction steps for rendering or interaction bugs).
2. Fork the repository and work on a focused branch.
3. Run `node tests/test-world.js index.html` from the root (Node.js 22 or later).
4. For visual changes, also run the app in a WebGL2-capable browser and attach screenshots or a short recording. Mock logic tests are not visual acceptance.
5. Open a pull request with the reason, changes, test evidence and known limitations.

Keep existing training, camera and navigation behavior intact unless the PR explicitly changes it. Do not submit credentials, personal information, third-party assets without compatible rights, or real medical data. All displayed training data is simulated.

Code contributions are accepted under the repository's MIT license.

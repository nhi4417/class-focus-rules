# Changelog

## Unreleased

- v4: `update.installConfirm` strings for the native update prompt.
- v3: canonical LF bytes (`* -text`), removed the legacy `automation.js`.
- v2: `ui.json` translations (en, vi, ja, zh).
- v1: initial `meet.json` with reaction, chat, and leave labels.

Rules versions are tagged `v<n>`. The app only accepts a version higher than the
one it has cached, and only after the signature and every file hash verify.

# class-focus-rules

Signed selector data, UI translations, and the update channel for
[Class Focus](https://github.com/nhi4417/class-focus).

Served from GitHub Pages:

```
https://nhi4417.github.io/class-focus-rules/manifest.json
https://nhi4417.github.io/class-focus-rules/latest.json
```

The app verifies the Ed25519 signature over the exact bytes and checks every
file's SHA-256 before caching a bundle. Nothing here runs before verification,
and nothing here may touch the media pipeline.

## Files

| File | Purpose |
|---|---|
| `manifest.json` | rules version, `minApp`, SHA-256 per file |
| `manifest.sig` | Ed25519 signature over `manifest.json` |
| `meet.json` | Meet selectors and reaction labels |
| `ui.json` | UI translations: `en`, `vi`, `ja`, `zh` |
| `latest.json` | Newest app version, download URL, SHA-256 |
| `latest.sig` | Ed25519 signature over `latest.json` |

`latest.json` is the only app-update channel. The camera guard and toolbar are
local to the app and are never served from this repository.

`.gitattributes` disables line-ending conversion (`* -text`). The signatures
cover exact bytes, so the manifest and descriptors are written as UTF-8 without
BOM and LF, matching what GitHub Pages serves.

## Languages

The Language menu reads `ui.json`. To add or edit a language:

1. Add a `language.<code>` entry plus the same keys as `en`.
2. Bump the manifest version (the helper script does this automatically).
3. Sign `manifest.json` and push.

Apps fetch the new bundle on the next launch. **Adding a language does not
require an app update**; only new UI keys introduced by a new app build do.

## Publishing

The signing tools live in the app repository (`scripts/`, PowerShell + OpenSSL
from Git for Windows) and use `keys/private.pem`, which is git-ignored.

```powershell
cd ..\class-focus

# rules (also bumps the manifest version)
.\scripts\manifest.ps1 -Dir ..\class-focus-rules
.\scripts\sign.ps1 -In ..\class-focus-rules\manifest.json `
                 -Out ..\class-focus-rules\manifest.sig

# app update descriptor
.\scripts\sign.ps1 -In ..\class-focus-rules\latest.json `
                 -Out ..\class-focus-rules\latest.sig

.\scripts\check.ps1

git -C ..\class-focus-rules add -- meet.json ui.json manifest.json manifest.sig latest.json latest.sig
git -C ..\class-focus-rules commit -m "rules v3"
git -C ..\class-focus-rules push
```

## Rules

- Never commit the private key.
- Never add code that records, uploads, or patches `getUserMedia`.
- Keep `minApp` honest: a rule that needs a new field must not reach old builds.
- Roll forward; do not rewrite published history.
- A refreshed bundle applies on the **next launch**; never swap rules under a
  running lesson.

# class-focus-rules

Signed selector data and update channel for
[Class Focus](https://github.com/nhi4417/class-focus).

Served from GitHub Pages:

```
https://nhi4417.github.io/class-focus-rules/manifest.json
https://nhi4417.github.io/class-focus-rules/latest.json
```

The app fetches this repository, verifies the Ed25519 signature over the exact
bytes, checks every file hash, and only then caches the bundle for the next
launch. Nothing here runs before verification, and nothing here may touch the
media pipeline.

## Files

| File | Purpose |
|---|---|
| `manifest.json` | version, `minApp`, sha256 per file |
| `manifest.sig` | Ed25519 signature over `manifest.json` |
| `meet.json` | label strings only |
| `automation.js` | generic lookup-and-click logic |
| `latest.json` | newest app version, download URL, sha256 |
| `latest.sig` | Ed25519 signature over `latest.json` |

The camera guard (`00-camera-guard.js`) is **local to the app** and is never
served from this repository.

## Publishing

```powershell
go run ../class-focus/tools/manifest -dir . -version 12
go run ../class-focus/tools/sign -key <private-key> -in manifest.json -out manifest.sig
git add . && git commit -m "rules v12" && git tag v12 && git push --tags
```

Tag names are `v<version>`, for example `v12`.

## Rules

- Never commit the private key.
- Never add code that records, uploads, or patches `getUserMedia`.
- Keep `minApp` honest: a rule that needs a new field must not reach old builds.
- Roll forward, never rewrite a tag.
- The app applies a refreshed bundle on the **next launch**; never swap rules
  under a running lesson.

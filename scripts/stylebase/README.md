# Stylebase fork

This fork of [vercel-labs/ui](https://github.com/vercel-labs/ui) is what Stylebase builds on while fixes wait to land upstream.

## Branches

- `main` mirrors upstream `main` and holds nothing of ours.
- `stylebase` is `main` plus our fixes. It's rebased onto `main` whenever upstream moves, and it's what gets published.
- Each fix has its own branch from `main`, so it can go upstream unchanged.

## A fix, start to finish

1. Open an issue on this fork: the problem, how to reproduce it, before and after (screenshots or test output), the cause and the fix.
2. Fix it on a branch from `main`, with a test that fails without the fix. Open a pull request into `stylebase` that closes the issue. Once it's merged, add it to [CHANGES.md](CHANGES.md) and put the two-line "Modified by" header at the top of each file it changes, as the license asks.
3. Once it has held up in Stylebase, open an issue upstream (unless one exists), then the upstream pull request from the same branch.
4. When upstream releases it, drop it from `stylebase` on the next rebase.

Behaviour upstream means to have isn't patched here; it's raised with them or handled in Stylebase.

## Publishing

The packages Stylebase uses go to npm as `@spindyzel/ui-sdk-core`, `-svelte`, `-vue` and `-react`. The version is upstream's with a `stylebase.N` suffix, like `0.1.0-beta.5.stylebase.1`, so it sorts after the upstream release it's based on and before the next one.

The [Stylebase release](../../.github/workflows/stylebase-release.yml) workflow publishes them when a `stylebase-v<version>` tag on the `stylebase` branch is pushed:

```sh
git tag stylebase-v0.1.0-beta.5.stylebase.1 origin/stylebase
git push origin stylebase-v0.1.0-beta.5.stylebase.1
```

It packs the four packages with `pack.mjs`, publishes core first and then svelte, vue and react (which name core as a peer), and points both `latest` and `stylebase` at the new version. It uses npm trusted publishing, so there's no token and no browser approval, and every version gets provenance. A `stylebase-dry-run-v<version>` tag packs and runs `npm publish --dry-run` only; delete it afterwards.

Each package's trusted publisher on npm (Settings, Trusted publishing) is GitHub Actions with user `husniramdani`, repository `ui`, workflow `stylebase-release.yml` and no environment, allowing `npm publish` and `npm dist-tag`.

To pack locally, run `node scripts/stylebase/pack.mjs 0.1.0-beta.5.stylebase.1`; the tarballs land in `.stylebase/`.

Stylebase installs them by alias, so its code keeps importing `@ui-sdk/*`:

```sh
pnpm add @ui-sdk/core@npm:@spindyzel/ui-sdk-core@0.1.0-beta.5.stylebase.1 \
  @ui-sdk/svelte@npm:@spindyzel/ui-sdk-svelte@0.1.0-beta.5.stylebase.1
```

Going back to upstream is a version change in the same place.

# Site development, API, and publishing

## Develop and build the site

## Astro site and JSON API

The catalog is built as a static Astro site and deployed to GitHub Pages with GitHub Actions. Requires Node.js 22.12 or later and npm.

Install dependencies and start the local development server:

```powershell
npm ci
npm run dev
```

The development command serves the catalog data and removes its temporary copy when the server stops. To build and preview the deployment output:

```powershell
npm run build
npm run preview
```

The source snapshots stay under `data/`. The build copies the API, snapshots, and pm-pl repository inventory into `dist/`. Local archived source ZIPs and PHARs are never included in the Pages artifact.

Remove the generated site, caches, and installed dependencies after previewing:

```powershell
npm run clean
```

The public catalog is hosted at <https://poggit-archive.github.io/>. Original PHAR and source ZIP assets are stored in <https://github.com/poggit-archive/artifacts> releases.

The API index has a stable address and points to the latest capture. Resolve each `files` entry relative to the index URL; for example, `releases.json` is available at `https://poggit-archive.github.io/data/api/v1/releases.json`. These short `/data/api/v1/` URLs always serve the files from the current snapshot. Timestamped snapshot originals stay in the repository for immutable history and provenance; the Pages build serves the current file only at its stable URL to avoid storing a second copy of the large catalog exports in the static artifact.

- `https://poggit-archive.github.io/data/api/v1/current.json` - latest snapshot pointer
- `https://poggit-archive.github.io/data/api/v1/summary.json` - capture time and catalog counts
- `https://poggit-archive.github.io/data/api/v1/releases.json` - all Poggit plugin release rows
- `https://poggit-archive.github.io/data/api/v1/virions.json` - parsed entries from the ranked top-300 virion page
- `https://poggit-archive.github.io/data/api/v1/sources.json` - unique GitHub repositories and observed build commits
- `https://poggit-archive.github.io/data/api/v1/downloads-plugins.json` and `downloads-virions.json` - archived artifact states and SHA-256
- `https://poggit-archive.github.io/data/api/v1/source-downloads.json` and `virion-source-downloads.json` - source ZIP preservation records
- `https://poggit-archive.github.io/data/api/v1/plugin-details.json.gz` - detailed plugin records
- `https://poggit-archive.github.io/data/api/v1/media-mirror.json` and `file-mirror.json` - preserved media and file manifests

The API is versioned. Each timestamped snapshot is immutable in the repository:

- `data/api/v1/current.json` - latest snapshot pointer
- `data/snapshots/<snapshot-id>/releases.json` - all Poggit release rows in that snapshot
- `data/snapshots/<snapshot-id>/virions.json` - parsed entries from the ranked top-300 virion page
- `data/snapshots/<snapshot-id>/sources.json` - unique GitHub repositories and observed build commits
- `data/snapshots/<snapshot-id>/downloads-plugins.json` - plugin artifact state and SHA-256
- `data/snapshots/<snapshot-id>/downloads-virions.json` - virion artifact state and SHA-256
- `data/snapshots/<snapshot-id>/source-downloads.json` - exact source commits, verified ZIP URLs, and SHA-256
- `data/snapshots/<snapshot-id>/virion-source-downloads.json` - virion source ZIPs, revision scope, license documents, and SHA-256
- `data/snapshots/<snapshot-id>/virion-source-plan.json` - pinned source discovery plan and supporting evidence
- `data/snapshots/<snapshot-id>/rebuilt-virions.json` - additional virion reconstruction provenance and verified PHAR assets

The browser links to verified archive release assets for original PHARs and source ZIPs. Rebuilt virion PHARs have a separate “Rebuilt PHAR” link with their source commit and build details in the link description. The browser does not fall back to Poggit downloads. When a source ZIP is unavailable, a clearly labeled upstream GitHub repository link may be shown. Entries without an original or rebuilt PHAR remain listed as metadata and show that the PHAR is not archived.

## Publishing checklist

Keep author, source, Poggit page, and license metadata with every item. Record missing license documents as **No License**, preserve any upstream license field, and retain nonempty custom license terms for review. Avoid branding that could make this independent archive look official.

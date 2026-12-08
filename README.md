# Poggit Archive

An independent, non-commercial preservation catalog for PocketMine-MP plugins and virions. The project is not affiliated with Poggit or PMMP.

## Current snapshot

The **14 October 2026** capture contains **1,450 plugin projects**, **5,021 plugin releases**, and **265 virion entries** from Poggit's ranked top-300 feed. It preserves metadata, provenance, original plugin PHARs, and available source and documentation records. The virion feed is not a complete historical catalog.

Browse the [public catalog](https://poggit-archive.github.io/) and its [preservation status](https://poggit-archive.github.io/preservation/).

## Run locally

Requires Node.js 22.12 or later and npm:

```powershell
npm ci
npm run dev
```

Run `npm run build` to generate the static site. See [development and publishing](docs/development.md) for build, preview, API, and deployment details.

## Documentation

- [Catalog pages, virions, and badges](docs/catalog.md)
- [Preservation model, coverage, and gaps](docs/preservation-status.md)
- [Capture and recovery workflows](docs/preservation-workflows.md)
- [Site development, API, and publishing](docs/development.md)

Original PHARs and verified source ZIPs are stored in [archive releases](https://github.com/poggit-archive/artifacts).
